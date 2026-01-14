// src/Components/Messaging.js
import React, { useState, useEffect } from "react";
import {
  Tooltip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
} from "@mui/material";
import { Message as MessageIcon } from "@mui/icons-material";
import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";

export default function Messaging() {
  const [stompClient, setStompClient] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [connected, setConnected] = useState(false);
  const [chatModalOpen, setChatModalOpen] = useState(false);

  // WebSocket connection
  useEffect(() => {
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
      if (client) client.disconnect();
    };
  }, []);

  const sendChatMessage = () => {
    if (!connected || !stompClient) return;
    if (chatInput.trim() === "") return;

    stompClient.send("/app/sendMsg", {}, chatInput);
    setChatMessages((prev) => [...prev, chatInput]);
    setChatInput("");
  };

  return (
    <Box component="span">
      {/* Chat Icon */}
      <Tooltip title="Chat">
        <IconButton onClick={() => setChatModalOpen(true)}>
          <MessageIcon />
        </IconButton>
      </Tooltip>

      {/* Chat Dialog */}
      <Dialog
        open={chatModalOpen}
        onClose={() => setChatModalOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Chat with Teacher</DialogTitle>
        <DialogContent sx={{ maxHeight: "50vh", overflowY: "auto" }}>
          {chatMessages.map((m, i) => (
            <Typography key={i} sx={{ mb: 1 }}>
              {m}
            </Typography>
          ))}
        </DialogContent>
        <DialogActions>
          <TextField
            fullWidth
            size="small"
            variant="outlined"
            placeholder="Type message..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendChatMessage()}
          />
          <Button onClick={sendChatMessage} variant="contained">
            Send
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
