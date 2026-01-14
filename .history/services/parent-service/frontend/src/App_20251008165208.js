import React, { useState } from "react";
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

// Example dynamic student data
const studentsData = [
  { id: 1, name: "Aarav Sharma", status: "Completed", paid: 85000, installments: [50000, 35000] },
  { id: 2, name: "Ishita Patel", status: "Partially Completed", paid: 40000, installments: [20000, 20000] },
  { id: 3, name: "Rohan Verma", status: "Not Completed", paid: 0, installments: [] },
  { id: 4, name: "Mansi Deshmukh", status: "Partially Completed", paid: 60000, installments: [30000, 30000] },
  { id: 5, name: "Karan Singh", status: "Completed", paid: 85000, installments: [85000] },
  { id: 6, name: "Neha Gupta", status: "Not Completed", paid: 0, installments: [] },
  { id: 7, name: "Aditi Joshi", status: "Partially Completed", paid: 20000, installments: [20000] },
  { id: 8, name: "Sahil Khan", status: "Completed", paid: 85000, installments: [40000, 25000, 20000] },
  { id: 9, name: "Pooja Reddy", status: "Partially Completed", paid: 50000, installments: [25000, 25000] },
  { id: 10, name: "Vivek Mehta", status: "Not Completed", paid: 0, installments: [] },
  { id: 11, name: "Sneha Iyer", status: "Completed", paid: 85000, installments: [85000] },
  { id: 12, name: "Aniket Kulkarni", status: "Partially Completed", paid: 30000, installments: [10000, 20000] },
  { id: 13, name: "Riya Das", status: "Completed", paid: 85000, installments: [50000, 35000] },
  { id: 14, name: "Aditya Pawar", status: "Not Completed", paid: 0, installments: [] },
  { id: 15, name: "Tanya Choudhary", status: "Partially Completed", paid: 70000, installments: [40000, 30000] },
];

export default function FeePayment({ open, onClose }) {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleStudentClick = (student) => setSelectedStudent(student);
  const handleBackToList = () => setSelectedStudent(null);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Students Fee Status</DialogTitle>
      <DialogContent>
        {!selectedStudent ? (
          <List>
            {studentsData.map((student) => (
              <ListItem key={student.id} button onClick={() => handleStudentClick(student)}>
                <ListItemText primary={student.name} secondary={`Status: ${student.status}`} />
              </ListItem>
            ))}
          </List>
        ) : (
          <div>
            <Typography variant="h6">{selectedStudent.name}</Typography>
            <Typography>Roll No: {selectedStudent.id}</Typography>
            <Typography sx={{ mt: 2 }}>Total Fees: ₹{totalFees.toLocaleString()}</Typography>
            <Typography>Paid: ₹{selectedStudent.paid.toLocaleString()}</Typography>
            <Typography>Pending: ₹{(totalFees - selectedStudent.paid).toLocaleString()}</Typography>

            <Typography sx={{ mt: 2 }} variant="subtitle1">Installments:</Typography>
            {selectedStudent.installments.length > 0 ? (
              <ul>
                {selectedStudent.installments.map((amt, i) => <li key={i}>₹{amt.toLocaleString()}</li>)}
              </ul>
            ) : (
              <Typography>No Payments Made Yet</Typography>
            )}

            {selectedStudent.status !== "Completed" ? (
              <Button variant="contained" sx={{ mt: 2 }}>Pay Now</Button>
            ) : (
              <Typography sx={{ mt: 2, color: "green" }}>✅ Fees Completed</Typography>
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
