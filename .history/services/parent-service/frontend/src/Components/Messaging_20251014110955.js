import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Paper,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function Messaging({ open, onClose }) {
  const [messages, setMessages] = useState([
    { from: "teacher", text: "Hello...How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const getTeacherReply = (parentMsg) => {
    const msg = parentMsg.toLowerCase();
    if (msg.includes("attendance")) return "Your child has been regular this month...";
    if (msg.includes("grade") || msg.includes("exam")) return "Your child scored 85% in the last exam & Next Exam conduct on Feb...";
    if (msg.includes("fee")) return "All fee details are updated. Pending: ₹15,000...";
    if (msg.includes("homework")) return "Homework for this week has been submitted...";
    return "Thanks for your message! We'll follow up soon...";
  };

  const handleSend = () => {
    if (input.trim() === "") return;
    const parentMessage = input;
    setMessages([...messages, { from: "parent", text: parentMessage }]);
    setInput("");

    //teacher response based on input
    setTimeout(() => {
      const reply = getTeacherReply(parentMessage);
      setMessages((prev) => [...prev, { from: "teacher", text: reply }]);
    }, 800);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        Parent - Teacher Chatbot
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ maxHeight: "60vh", overflowY: "auto" }}>
        <List>
          {messages.map((msg, idx) => (
            <ListItem key={idx} sx={{ justifyContent: msg.from === "parent" ? "flex-end" : "flex-start" }}>
              <Paper
                sx={{
                  p: 1.5,
                  bgcolor: msg.from === "parent" ? "#1976d2" : "#e0e0e0",
                  color: msg.from === "parent" ? "white" : "black",
                  maxWidth: "70%",
                }}
              >
                <ListItemText primary={msg.text} />
              </Paper>
            </ListItem>
          ))}
        </List>
      </DialogContent>

      <DialogActions sx={{ display: "flex", gap: 1, p: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button variant="contained" onClick={handleSend}>
          Send
        </Button>
      </DialogActions>
    </Dialog>
  );
}
