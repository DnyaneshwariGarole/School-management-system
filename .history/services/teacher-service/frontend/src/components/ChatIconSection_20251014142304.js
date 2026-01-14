import React, { useState, useEffect } from "react";
import {
  Box,
  Tooltip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Paper,
  TextField,
  Button,
} from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";

export default function ChatIconSection() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [ws, setWs] = useState(null);

 useEffect(() => {
  if (stompClient) return; // only create one connection

  const socket = new SockJS("http://localhost:8080/ws-parent");
  const client = Stomp.over(socket);

  client.connect({}, () => {
    console.log("Connected to Parent backend");
    setConnected(true);

    client.subscribe("/topic/messages", (msg) => {
      setChatMessages((prev) => [...prev, msg.body]);
    });
  });

  setStompClient(client);

  return () => {
    if (client && client.connected) client.disconnect();
  };
}, []);


  const handleChatSend = () => {
    if (!chatInput.trim() || !ws) return;
    ws.send(chatInput);
    setChatMessages((prev) => [...prev, { from: "teacher", text: chatInput }]);
    setChatInput("");
  };

  return (
    <Box>
      <Tooltip title="Chat" arrow>
        <IconButton onClick={() => setChatOpen(true)} sx={{ color: "#fff", mr: 2 }}>
          <ChatIcon fontSize="large" />
        </IconButton>
      </Tooltip>

      {/* Chat Dialog */}
      <Dialog open={chatOpen} onClose={() => setChatOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Response to Parent
          <IconButton onClick={() => setChatOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ maxHeight: "60vh", overflowY: "auto" }}>
          <List>
            {chatMessages.map((msg, idx) => (
              <ListItem key={idx} sx={{ justifyContent: msg.from === "teacher" ? "flex-end" : "flex-start" }}>
                <Paper
                  sx={{
                    p: 1.5,
                    bgcolor: msg.from === "teacher" ? "#1976d2" : "#e0e0e0",
                    color: msg.from === "teacher" ? "white" : "black",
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
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
          />
          <Button variant="contained" onClick={handleChatSend}>
            Send
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
