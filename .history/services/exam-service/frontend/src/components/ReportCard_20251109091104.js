import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableFooter,
  TableContainer,
} from "@mui/material";

const subjects = [
  { code: "MTH101", name: "Mathematics" },
  { code: "SCI101", name: "Science" },
  { code: "ENG101", name: "English" },
  { code: "HIS101", name: "History" },
];

const ReportCard = ({ open, onClose, reportType, students }) => {
  const [studentName, setStudentName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [reportData, setReportData] = useState(null);

  const generateReport = async () => {
    
    const marks = subjects.map((subj) => {
      const obtained = Math.floor(Math.random() * 50) + 50; 
      const grade =
        obtained >= 90
          ? "A"
          : obtained >= 75
          ? "B"
          : obtained >= 60
          ? "C"
          : "D";
      return {
        ...subj,
        total: 100,
        obtained,
        grade,
      };
    });

    const totalObtained = marks.reduce((sum, m) => sum + m.obtained, 0);
    const totalMarks = marks.reduce((sum, m) => sum + m.total, 0);

    const newReport = {
      studentName,
      rollNo,
      className: "10th",
      marks,
      totalObtained,
      totalMarks,
    };

    setReportData(newReport);

    //Save to PostgreSQL
    try {
      await fetch("http://localhost:5003/api/reportcard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReport),
      });
    } catch (err) {
      console.error("Error saving report card:", err);
    }
  };

  const handleClose = () => {
    setReportData(null); 
    setStudentName("");
    setRollNo("");
    onClose();
  };

  return (
  <Dialog
  open={open}
  onClose={handleClose}
  fullWidth
  PaperProps={{
    sx: {
      width: reportData ? '95%' : '300px',    
      minHeight: reportData ? 'auto' : '100px', 
      maxHeight: '70vh',                       
      margin: 'auto',
    },
  }}
>

    <DialogTitle>
      {reportType === "Pass" || reportType === "Fail"
        ? `${reportType} Students`
        : reportData
        ? "Report Card"
        : "Generate Report Card"}
    </DialogTitle>

    <DialogContent sx={{ py: 0.5}}>
      
      {/*Pass List*/}
{reportType === "Pass" && (
  <TableContainer
    sx={{
      
       maxHeight: 900, 
      width: '100%',     
      margin: '5px auto', 
    }}
  >
    <Table size="small" stickyHeader>
      <TableHead>
        <TableRow>
          <TableCell>Roll No</TableCell>
          <TableCell>Name</TableCell>
          <TableCell>Class</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {students
          .filter((s) => s.status === "Pass")
          .map((s) => (
            <TableRow key={s.id}>
              <TableCell>{s.rollNo}</TableCell>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.className}</TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  </TableContainer>
)}

{/*Fail List*/}
{reportType === "Fail" && (
  <TableContainer
    sx={{
      maxHeight: 250, 
      width: '100%',    
      margin: '0 auto',
    }}
  >
    <Table size="small" stickyHeader>
      <TableHead>
        <TableRow>
          <TableCell>Roll No</TableCell>
          <TableCell>Name</TableCell>
          <TableCell>Class</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {students
          .filter((s) => s.status === "Fail")
          .map((s) => (
            <TableRow key={s.id}>
              <TableCell>{s.rollNo}</TableCell>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.className}</TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  </TableContainer>
)}


      
      {reportType === "form" && !reportData && (
        <>
          <TextField
            label="Student Name"
            sx={{
              width: '75%',
              margin: '10px auto',
              display: 'block',
              '& .MuiInputBase-root': { height: 45 }, 
            }}
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
          <TextField
            label="Roll No"
            sx={{
              width: '75%',
              margin: '15px auto',
              display: 'block',
              '& .MuiInputBase-root': { height: 45 },
            }}
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
          />
          <Button
            variant="contained"
            color="primary"
            sx={{
              display: 'block',
              margin: '15px auto',
              minWidth: '80px',
              width: '47%',
              fontSize: '0.775rem', 
              whiteSpace: 'nowrap',  
            }}
            onClick={() => {
              const valid = students.some(
                (s) =>
                  s.name.toLowerCase() === studentName.toLowerCase().trim() &&
                  s.rollNo.toString() === rollNo.trim()
              );
              if (!valid) {
                alert("Please fill correct student name and roll number from list!");
                return;
              }
              generateReport();
            }}
          >
            Report Card
          </Button>
        </>
      )}

      {/*REport*/}
      {reportData && (
        <div style={{ width: '95%', margin: 'auto' }}> 
          <h4>
            Name: {reportData.studentName} | Roll No: {reportData.rollNo} |
            Class: {reportData.className}
          </h4>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Subject Code</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Total Marks</TableCell>
                <TableCell>Obtained</TableCell>
                <TableCell>Grade</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reportData.marks.map((m, idx) => (
                <TableRow key={idx}>
                  <TableCell>{m.code}</TableCell>
                  <TableCell>{m.name}</TableCell>
                  <TableCell>{m.total}</TableCell>
                  <TableCell>{m.obtained}</TableCell>
                  <TableCell>{m.grade}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2} style={{ fontWeight: "bold" }}>
                  Total
                </TableCell>
                <TableCell style={{ fontWeight: "bold" }}>
                  {reportData.totalMarks}
                </TableCell>
                <TableCell style={{ fontWeight: "bold" }}>
                  {reportData.totalObtained}
                </TableCell>
                <TableCell />
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      )}
    </DialogContent>

    <DialogActions>
      <Button onClick={handleClose}>Close</Button>
    </DialogActions>
  </Dialog>
       
  );
};

export default ReportCard;
