import React, { useState, useEffect} from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  IconButton,
  Tooltip,
  Typography,
   
} from "@mui/material";
import {
  AccountBalanceWallet,
  People,
  Notifications,
  Chat as ChatIcon,
  Dashboard as DashboardIcon,
} from "@mui/icons-material";

import FeePayment from "./Components/FeePayment";
import Messaging from "./Components/Messaging";
import Dashboard from "./Components/Dashboard";
import ChildPerformance from "./Components/ChildPerformance";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from "@mui/material";


import { QRCodeSVG } from "qrcode.react";

import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";


function App() {
  const [selected, setSelected] = useState("dashboard");

  // modal states
  const [childModalOpen, setChildModalOpen] = useState(false);
  const [feeModalOpen, setFeeModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
const [qrStudent, setQrStudent] = useState(null);
const totalFees = 85000;

  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [chatModalOpen, setChatModalOpen] = useState(false);

//chat state
  const [stompClient, setStompClient] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
 const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = new SockJS("http://localhost:8080/ws-parent");
    const client = Stomp.over(socket);

    client.connect({}, () => {
      console.log("Connected to Parent backend");
      setConnected(true);

      client.subscribe("/topic/messages", (msg) => {
        setMessages((prev) => [...prev, msg.body]);
      });
    });

    setStompClient(client);

    return () => {
      if (client) client.disconnect();
    };
  }, []);

   const sendMessage = () => {
     if (!connected || !stompClient) {
      console.warn("STOMP client not connected yet!");
      return;
    }
     if (input.trim() === "") return;

    stompClient.send("/app/sendMsg", {}, input);
    setInput("");
  };

  const handleIconClick = (menu) => {
    if (menu === "performance") setChildModalOpen(true);
    else if (menu === "fees") setFeeModalOpen(true);
    else if (menu === "messaging") setMessageModalOpen(true);
     else if (menu === "chat") setChatModalOpen(true);
    else setSelected("dashboard");//for show in background
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <CssBaseline />


      {/*heading*/}
      <AppBar position="fixed" sx={{ zIndex: 1201, backgroundColor: "#1976d2" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h5" noWrap component="div">
            Parent Dashboard
          </Typography>

          {/*Icons*/}
          <Box>
            <Tooltip title="Dashboard">
  <IconButton
    onClick={() => handleIconClick("dashboard")}
    sx={{  color: selected === "dashboard" ? "#322d2dff" : "inherit",
            bgcolor: selected === "dashboard" ? "rgba(0,0,0,0.2)" : "transparent",
             "&:hover": { bgcolor: "rgba(143, 135, 135, 0.3)" }, borderRadius: 1, }} >
    <DashboardIcon />
  </IconButton>
</Tooltip>


            <Tooltip title="Child Performance">
              <IconButton onClick={() => handleIconClick("performance")}>
                <People />
              </IconButton>
            </Tooltip>

            <Tooltip title="Fee Payment">
              <IconButton onClick={() => handleIconClick("fees")}>
                <AccountBalanceWallet />
              </IconButton>
            </Tooltip>

            <Tooltip title="Messaging">
              <IconButton onClick={() => handleIconClick("messaging")}>
                <Notifications />
              </IconButton>
            </Tooltip>

            <Tooltip title="Chat with Teacher">
              <IconButton onClick={() => handleIconClick("chat")}>
                <ChatIcon /> {/* New icon for chatbot */}
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
          

      {/* Main Content for dashboard*/}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#f5f5f5",
          p: 3,
          mt: "64px",
        }}
      >
        {selected === "dashboard" && <Dashboard />}
      </Box>

      {/* Popups */}
      <ChildPerformance open={childModalOpen} onClose={() => setChildModalOpen(false)} />
      
          <FeePayment open={feeModalOpen} onClose={() => setFeeModalOpen(false)} setQrStudent={setQrStudent} 
             setQrModalOpen={setQrModalOpen} />

          <Dialog
  open={qrModalOpen}
  onClose={() => setQrModalOpen(false)}
  maxWidth="xs"
  fullWidth
>
  <DialogTitle>Pay Fees - {qrStudent?.name}</DialogTitle>
  <DialogContent
  sx={{ display: "flex", justifyContent: "center", alignItems: "center", p: 3 }}
>
  {qrStudent && (
    <QRCodeSVG
      value={`Student:${qrStudent.name},ID:${qrStudent.id},Amount:${totalFees - qrStudent.paid}`}
      size={200}
    />
  )}
</DialogContent>

  <DialogActions>
    <Button onClick={() => setQrModalOpen(false)}>Close</Button>
  </DialogActions>
</Dialog>


        <Messaging  open={messageModalOpen}  onClose={() => setMessageModalOpen(false)}/>


 {/* Chat Modal */}
      <Dialog open={chatModalOpen} onClose={() => setChatModalOpen(false)} fullWidth maxWidth="sm">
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

export default App;
