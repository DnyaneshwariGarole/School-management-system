import React, { useState, useEffect, useRef } from "react";
import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";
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
  const [connected, setConnected] = useState(false);

  const stompClient = useRef(null);
  const clientId = useRef(`parent-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    if (stompClient.current) return; // prevents multiple connections

    const socket = new SockJS("http://localhost:8080/ws-parent");
    const client = Stomp.over(socket);

    client.connect({}, () => {
      console.log("Connected to backend");
      setConnected(true);

      // Subscribe to messages
      client.subscribe("/topic/messages", (msg) => {
        const message = JSON.parse(msg.body);

        // Only show messages not sent by this client
        if (message.senderId === clientId.current) return;

        setChatMessages(prev => [...prev, { from: "teacher", text: message.text }]);
      });
    });

    stompClient.current = client;

    return () => {
      if (stompClient.current && stompClient.current.connected) {
        stompClient.current.disconnect();
      }
    };
  }, []);

  const handleChatSend = () => {
    if (!chatInput.trim() || !connected || !stompClient.current) return;

    // Send JSON with senderId
    const message = { text: chatInput, senderId: clientId.current };
    stompClient.current.send("/app/sendMsg", {}, JSON.stringify(message));

    // Add message locally
    setChatMessages(prev => [...prev, { from: "parent", text: chatInput }]);
    setChatInput("");
  };

  return (
    <Box>
      <Tooltip title="Chat" arrow>
        <IconButton onClick={() => setChatOpen(true)} sx={{ color: "#fff", mr: 2 }}>
          <ChatIcon fontSize="large" />
        </IconButton>
      </Tooltip>

      <Dialog open={chatOpen} onClose={() => setChatOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Chat with Teacher
          <IconButton onClick={() => setChatOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ maxHeight: "60vh", overflowY: "auto" }}>
          <List>
            {chatMessages.map((msg, idx) => (
              <ListItem key={idx} sx={{ justifyContent: msg.from === "parent" ? "flex-end" : "flex-start" }}>
                <Paper sx={{
                  p: 1.5,
                  bgcolor: msg.from === "parent" ? "#1976d2" : "#e0e0e0",
                  color: msg.from === "parent" ? "white" : "black",
                  maxWidth: "70%",
                }}>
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
          <Button variant="contained" onClick={handleChatSend}>Send</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
