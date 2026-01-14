import React, { useEffect, useState, useCallback, useRef } from "react";
import axios from "axios";
import * as XLSX from "xlsx";


import Dropdown from "react-bootstrap/Dropdown";
import "bootstrap/dist/css/bootstrap.min.css";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import UploadFileIcon from "@mui/icons-material/UploadFile";
import DownloadIcon from "@mui/icons-material/Download";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";


const daysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();

const ROW_HEIGHT = 58;


const StudentAttendance = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [month, setMonth] = useState("July");
  const [year, setYear] = useState(2025);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editEmployee, setEditEmployee] = useState({ id: "", name: "" });

  const [isFullscreen, setIsFullscreen] = useState(false);

 const monthIndex = new Date(`${month} 1, ${year}`).getMonth();

  const totalDays = daysInMonth(monthIndex, year);

  const leftRef = useRef(null);
  const midRef = useRef(null);
  const rightRef = useRef(null);

  //Tuned widths
  const LEFT_COL_1 = 65; //emp id
  const LEFT_COL_2 = 130; // Emp Name
  const DAY_COL_WIDTH = 48; 
  const RIGHT_SUM_COL_WIDTH = 68; 
  const ACTION_COL_WIDTH = 170; 

  const VISIBLE_DAY_COUNT = 7;
  const middleVisibleWidth = DAY_COL_WIDTH * VISIBLE_DAY_COUNT;

  const leftTableWidth = LEFT_COL_1 + LEFT_COL_2;
  const rightColsCount = 6; 
  const rightTableWidth = RIGHT_SUM_COL_WIDTH * (rightColsCount - 1) + ACTION_COL_WIDTH;

  // Fecthing data  
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students");
     
     const sorted = res.data.sort((a, b) =>
  a.id === 1 ? -1 : b.id === 1 ? 1 : a.id - b.id
);

const mapped = sorted.map((s) => ({
  id: s.id,
  name: s.name,
}));
 
      setEmployees(mapped);
    } catch (err) {
      console.error("Error fetching students:", err);
      toast.error("Failed to fetch students.");
    }
  };

  const fetchAttendance = useCallback(async () => {
    try {
      const start = `${year}-${String(monthIndex + 1).padStart(2, "0")}-01`;
      const end = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${totalDays}`;
      const res = await axios.get("http://localhost:5000/api/attendance", {
        params: { start, end },
      });
      const data = {};
      res.data.forEach(({ student_id, attendance_date, hours }) => {
        const day = new Date(attendance_date).getDate();
        if (!data[student_id]) data[student_id] = {};
        data[student_id][day] = Math.floor(hours);
      });
      setAttendance(data);
    } catch (err) {
      console.error("Error fetching attendance:", err);
      toast.error("Failed to fetch attendance.");
    }
  }, [monthIndex, totalDays, year]);
  

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [month, year, fetchAttendance]);


  // Change attendance
  const handleChange = async (employeeId, day, value) => {
  const hours = parseInt(value) || 0;

  const formattedDate = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  try {
    await axios.post("http://localhost:5000/api/attendance", {
      studentId: employeeId,  
      date: formattedDate,
      hours: hours
    });

    setAttendance((prev) => ({
      ...prev,
      [employeeId]: { ...prev[employeeId], [day]: hours },
    }));
  } catch (err) {
    console.error("Error saving attendance:", err);
    toast.error("Failed to save attendance.");
  }
};


  
  const countSummary = (empData) => {
    let half = 0, full = 0, absent = 0, ot = 0;
    for (let d = 1; d <= totalDays; d++) {
      const h = Math.floor(empData?.[d] || 0);
      if (h === 0) absent++;
      else if (h === 4) half++;
      else if (h === 8) full++;
      else if (h > 8) {
        full++;
        ot += h - 8;
      } else if (h > 0) half++;
    }
    return { half, full, absent, ot, total: half + full + absent };
  };

 
  const exportSummary = () => {
    const data = employees.map((emp) => {
      const summary = countSummary(attendance[emp.id]);
      return {
        "Employee ID": emp.id,
        "Employee Name": emp.name,
        "Half Day": summary.half,
        "Full Day": summary.full,
        Absent: summary.absent,
        Overtime: summary.ot,
        "Total Days": summary.total,
      };
    });
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance Summary");
    XLSX.writeFile(wb, "attendance_summary.xlsx");
    toast.success("Attendance summary exported.");
  };

  const downloadTemplate = () => {
    const template = employees.map((e) => ({
      "Employee ID": e.id,
      "Employee Name": e.name,
    }));
    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    XLSX.writeFile(wb, "upload_template.xlsx");
    toast.success("Template downloaded.");
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      await axios.post("http://localhost:5000/api/upload-attendance", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("File uploaded and attendance saved.");
      await fetchAttendance();
    } catch (err) {
      console.error("Upload failed:", err);
      toast.error("Failed to upload attendance file.");
    }
  };

  const handleEdit = (employee) => {
    setEditEmployee({ id: employee.id, name: employee.name });
    setEditModalOpen(true);
  };

  const handleView = (employee, summary) => {
    toast.info(
      `📋 ${employee.name}: Half: ${summary.half}, Full: ${summary.full}, Absent: ${summary.absent}, OT: ${summary.ot}, Total: ${summary.total}`
    );
  };

  const handleDelete = (employeeId) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees((prev) => prev.filter((e) => e.id !== employeeId));
      setAttendance((prev) => {
        const updated = { ...prev };
        delete updated[employeeId];
        return updated;
      });
      toast.success("Employee deleted successfully.");
    }
  };

  // Fullscreen 
  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  //Scroll 
  const handleScroll = (source) => {
    if (!leftRef.current || !midRef.current || !rightRef.current) return;
    const scrollTop = source.scrollTop;
    [leftRef.current, midRef.current, rightRef.current].forEach((el) => {
      if (el !== source && Math.abs(el.scrollTop - scrollTop) > 1) el.scrollTop = scrollTop;
    });
  };

  const cellStyle = {
    height: ROW_HEIGHT,
    lineHeight: `${ROW_HEIGHT}px`,
    padding: "0 4px",
    fontSize: 13,
    borderTop: "1px solid #e0e0e0",
    borderBottom: "1px solid #e0e0e0",
    boxSizing: "border-box",
    margin: 0, 
   
  };

  return (
    <div className="container-fluid p-0">
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar />

      {/* Header */}
      <Box sx={{ position: "sticky", top: 0, zIndex: 40, backgroundColor: "#fff", borderBottom: "1px solid #ccc", p: "10px 20px" }}>
        <Typography variant="h6" sx={{ mb: 1, textAlign: "left", fontWeight: 600 }}>
          Student Attendance
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, alignItems: "center" }}>
          <Box sx={{ width: 140 }}>
            <select className="form-select form-select-sm" value={month} onChange={(e) => setMonth(e.target.value)}>
              {[
                "January","February","March","April","May","June",
                "July","August","September","October","November","December",
              ].map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </Box>

          <Box sx={{ width: 100 }}>
            <select className="form-select form-select-sm" value={year} onChange={(e) => setYear(parseInt(e.target.value))}>
              {[2022,2023,2024,2025,2026].map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </Box>

          <Button variant="contained" color="success" size="small" onClick={exportSummary} startIcon={<ExitToAppIcon />} sx={{ textTransform: "none" }}>
            Go to Export
          </Button>

          <Dropdown>
            <Dropdown.Toggle variant="secondary" size="sm">Template</Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={downloadTemplate}><DownloadIcon sx={{ fontSize: 16, mr: 0.5 }} />Download Template</Dropdown.Item>
              <Dropdown.Item as="label" style={{ cursor: "pointer" }}>
                <UploadFileIcon sx={{ fontSize: 16, mr: 0.5 }} />Upload File
                <input type="file" accept=".xlsx, .xls" style={{ display: "none" }} onChange={handleFileUpload} />
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Box>
      </Box>

      
      <Box sx={{ display: "flex", alignItems: "stretch" }}>
        {/* LEFT sticky */}
        <TableContainer
          component={Paper}
          ref={leftRef}
          onScroll={(e) => handleScroll(e.target)}
          sx={{
            width: `${leftTableWidth}px`,
            maxHeight: "62vh",
            overflowY: "hidden",
            overflowX: "auto",
            borderRight: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <Table stickyHeader sx={{ tableLayout: "fixed" }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ minWidth: LEFT_COL_1, textAlign: "center",...cellStyle, backgroundColor: "#fff", fontSize: 13 }}>Student Id</TableCell>
                <TableCell sx={{ minWidth: LEFT_COL_2, ...cellStyle, backgroundColor: "#fff", fontSize: 13 }}>Student Name</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {employees.map((emp) => (
                <TableRow key={`mid-${emp.id}`} hover sx={{ height: ROW_HEIGHT }}>
                  <TableCell sx={{ minWidth: LEFT_COL_1, textAlign: "center",...cellStyle }}>{emp.id}</TableCell>
                  <TableCell sx={{ minWidth: LEFT_COL_2, ...cellStyle }}>{emp.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* MIDDLE scrollable days */}
        <Box sx={{ flex: "1 1 auto", minWidth: `${middleVisibleWidth}px`, maxWidth: `${middleVisibleWidth}px`, overflow: "hidden", borderRight: "1px solid rgba(0,0,0,0.08)" }}>
          <TableContainer
            component={Paper}
            ref={midRef}
            onScroll={(e) => handleScroll(e.target)}
            sx={{
              width: "100%",
              maxHeight: "62vh",
              overflowX: "auto",
              overflowY: "hidden",
              scrollbarGutter: "stable",
            }}
          >
            <Table stickyHeader sx={{ minWidth: `${Math.max(totalDays, VISIBLE_DAY_COUNT) * DAY_COL_WIDTH}px`, tableLayout: "fixed" }}>
              <TableHead>
                <TableRow sx={{ height: 58 }}>
                  {Array.from({ length: totalDays }, (_, i) => (
                    <TableCell
                      key={`day-head-${i}`}
                      sx={{
                        minWidth: DAY_COL_WIDTH,
                        maxWidth: DAY_COL_WIDTH,
                        textAlign: "center",
                        ...cellStyle,
                        backgroundColor: "#f8f9fa",
                      }}
                    >
                      {i + 1}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {employees.map((emp) => {
                  const empData = attendance[emp.id] || {};
                  return (
                    <TableRow key={`mid-${emp.id}`} hover sx={{ height: ROW_HEIGHT }}>
                      {Array.from({ length: totalDays }, (_, i) => {
                        const day = i + 1;
                        const value = empData[day] || 0;
                        const title =
                          value === 0 ? "Absent" : value === 4 ? "Half Day" : value === 8 ? "Full Day" : `Full Day + ${value - 8}h OT`;
                        const circleContent = value === 0 ? "✖" : value === 4 ? "◐" : value === 8 ? "✔" : "➕";
                        const circleBg = value === 0 ? "#d9534f" : value === 4 ? "#f0ad4e" : value === 8 ? "#4caf50" : "#4169e1";
                        return (
                          <TableCell key={`mid-${emp.id}-day-${day}`} sx={{ minWidth: DAY_COL_WIDTH, maxWidth: DAY_COL_WIDTH, textAlign: "center", ...cellStyle }}>
                            <Tooltip title={title}>
                              <Box
                                onClick={() => {
                                  const next = value === 0 ? 4 : value === 4 ? 8 : value === 8 ? 10 : 0;
                                  handleChange(emp.id, day, next);
                                }}
                                sx={{
                                  width: 22,
                                  height: 22,
                                  borderRadius: "50%",
                                  backgroundColor: circleBg,
                                  border: "2px solid black",
                                  cursor: "pointer",
                                  margin: "0 auto",
                                  color: "white",
                                  fontSize: 14,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontWeight: 700,
                                }}
                              >
                                {circleContent}
                              </Box>
                            </Tooltip>
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        
        <TableContainer
  component={Paper}
  ref={rightRef}
  onScroll={(e) => handleScroll(e.target)}
  sx={{
    width: `${rightTableWidth}px`,
    maxHeight: "62vh",
    overflowY: "hidden",
    overflowX: "hidden",
  }}
>
  <Table stickyHeader sx={{ tableLayout: "fixed" }}>
    <TableHead>
      <TableRow sx={{ height: ROW_HEIGHT }}>
        <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>Half Day</TableCell>
        <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>Full Day</TableCell>
        <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>Absent</TableCell>
        <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>Overtime</TableCell>
        <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>Total Days</TableCell>
        <TableCell sx={{ minWidth: ACTION_COL_WIDTH, textAlign: "center", ...cellStyle }}>Actions</TableCell>
      </TableRow>
    </TableHead>

    <TableBody>
      {employees.map((emp) => {
        const summary = countSummary(attendance[emp.id] || {});
        return (
          <TableRow key={`summary-${emp.id}`} hover sx={{ height: ROW_HEIGHT }}>
            <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>{summary.half}</TableCell>
            <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>{summary.full}</TableCell>
            <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>{summary.absent}</TableCell>
            <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>{summary.ot}</TableCell>
            <TableCell sx={{ minWidth: RIGHT_SUM_COL_WIDTH, textAlign: "center", ...cellStyle }}>{summary.total}</TableCell>
            <TableCell sx={{ minWidth: ACTION_COL_WIDTH, textAlign: "center", ...cellStyle, p: 0 }}>
              <Box sx={{ display: "flex", gap: 0.5, justifyContent: "center", alignItems: "center" }}>
                <IconButton size="small" color="primary" onClick={() => handleEdit(emp)}><EditIcon fontSize="small" /></IconButton>
                <IconButton size="small" color="info" onClick={() => handleView(emp, summary)}><VisibilityIcon fontSize="small" /></IconButton>
                <IconButton size="small" color="error" onClick={() => handleDelete(emp.id)}><DeleteIcon fontSize="small" /></IconButton>
              </Box>
            </TableCell>
          </TableRow>
        );
      })}
    </TableBody>
  </Table>
</TableContainer>

      </Box>

     
      <Box sx={{ position: "fixed", bottom: 20, right: 20 }}>
        <IconButton onClick={toggleFullscreen} color="primary" size="large" sx={{ bgcolor: "white" }}>
          {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
        </IconButton>
      </Box>

      <Modal open={editModalOpen} onClose={() => setEditModalOpen(false)}>
        <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 360, bgcolor: "background.paper", boxShadow: 24, p: 4, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>Edit Employee</Typography>
          <TextField
            label="Employee Name"
            fullWidth
            value={editEmployee.name}
            onChange={(e) => setEditEmployee({ ...editEmployee, name: e.target.value })}
            sx={{ mb: 2 }}
            size="small"
          />
          <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
            <Button variant="outlined" onClick={() => setEditModalOpen(false)}>Cancel</Button>
            <Button variant="contained" color="primary" onClick={async () => {
              try {
                await axios.put(`http://localhost:5000/api/students/${editEmployee.id}`, { name: editEmployee.name });
                setEmployees((prev) => prev.map((e) => (e.id === editEmployee.id ? { ...e, name: editEmployee.name } : e)));
                setEditModalOpen(false);
                toast.success("Employee updated successfully.");
              } catch (err) {
                console.error("Failed to update employee:", err);
                toast.error("Failed to update employee.");
              }
            }}>Save Changes</Button>
          </Box>
        </Box>
      </Modal>
    </div>
  );
};

export default StudentAttendance;
