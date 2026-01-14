import React, { useState, useEffect } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const totalFees = 85000;


const studentsData = [
  { id: 1, name: "Mansi Raut", status: "Completed", paid: 85000, installments: [50000, 35000] },
  { id: 2, name: "Achal Padol", status: "Partially Completed", paid: 40000, installments: [20000, 20000] },
  { id: 3, name: "Shantanu Sultane", status: "Not Completed", paid: 0, installments: [] },
  { id: 4, name: "Nikita Mirkar", status: "Partially Completed", paid: 60000, installments: [30000, 30000] },
  { id: 5, name: "Navnath Daud", status: "Completed", paid: 85000, installments: [85000] },
  { id: 6, name: "Harsh Kakde", status: "Not Completed", paid: 0, installments: [] },
  { id: 7, name: "Kiran Hiwale", status: "Partially Completed", paid: 20000, installments: [20000] },
  { id: 8, name: "Samyak Sonune ", status: "Completed", paid: 85000, installments: [40000, 25000, 20000] },
  { id: 9, name: "Divya Deshmane", status: "Partially Completed", paid: 50000, installments: [25000, 25000] },
  { id: 10, name: "Divyani Patil", status: "Not Completed", paid: 0, installments: [] },
  { id: 11, name: "Ajay Ingle", status: "Completed", paid: 85000, installments: [85000] },
  { id: 12, name: "Nikita Pawar", status: "Partially Completed", paid: 30000, installments: [10000, 20000] },
  { id: 13, name: "Harsh Borkar", status: "Completed", paid: 85000, installments: [50000, 35000] },
  { id: 14, name: "Shreyash Vaidya", status: "Not Completed", paid: 0, installments: [] },
  { id: 15, name: "Sanika Kare", status: "Partially Completed", paid: 70000, installments: [40000, 30000] },
];


export default function FeePayment({ open, onClose, setQrStudent, setQrModalOpen }){
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [students, setStudents] = useState([]);


  const handleStudentClick = (student) => setSelectedStudent(student);
  const handleBackToList = () => setSelectedStudent(null);

  const fetchStudents = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/parents/students");
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

    useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        
      <DialogTitle>Students Fee Status</DialogTitle>
      <DialogContent>
        {!selectedStudent ? (
          <List>
            {studentsData.map((student) => (
              <ListItem key={student.id} component="button" onClick={() => handleStudentClick(student)}>
                <ListItemText primary={student.name} secondary={`Status: ${student.status}`} />
              </ListItem>
            ))}
          </List>
        ) : (
          <div>
            <Typography variant="h6">{selectedStudent.name}</Typography>
            <Typography>Roll No: {selectedStudent.id}</Typography>
            <Typography sx={{ mt: 2 }}>Total Fees: Rs.{totalFees.toLocaleString()}</Typography>
            <Typography>Paid: Rs.{selectedStudent.paid.toLocaleString()}</Typography>
            <Typography>Pending: Rs.{(totalFees - selectedStudent.paid).toLocaleString()}</Typography>

            <Typography sx={{ mt: 2 }} variant="subtitle1">Installments:</Typography>
            {selectedStudent.installments.length > 0 ? (
              <ul>
                {selectedStudent.installments.map((amt, i) => <li key={i}>Rs.{amt.toLocaleString()}</li>)}
              </ul>
            ) : (
              <Typography>No Payments Made Yet</Typography>
            )}

            
{selectedStudent.status !== "Completed" ? (
  <Button
    variant="contained"
    sx={{ mt: 2 }}
    onClick={() => {
      setQrStudent(selectedStudent);
      setQrModalOpen(true); 
    }}
  >
    Pay Now
  </Button>
) : (
  <Typography sx={{ mt: 2, color: "green" }}>Fees Completed</Typography>
)}
             

            <Button sx={{ mt: 2 }} onClick={handleBackToList}>Back to List</Button>
          </div>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>

      
    </Dialog>
  );
}
