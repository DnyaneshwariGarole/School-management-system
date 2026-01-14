import WebSocket from "ws";

const WS_URI = "ws://localhost:8082"; // broker address
const ws = new WebSocket(WS_URI);

ws.on("open", () => {
  console.log("Connected to broker");
  // Register as teacher
  ws.send(JSON.stringify({ type: "register", role: "teacher" }));
});

ws.on("message", (msg) => {
  try {
    const data = JSON.parse(msg.toString());
    console.log("Message received:", data);
    // TODO: update teacher UI here
  } catch (err) {
    console.error("Failed to parse message:", err);
  }
});

ws.on("close", () => {
  console.log("Disconnected from broker");
});

ws.on("error", (err) => {
  console.error("WebSocket error:", err);
});

// Function to send a message from teacher UI
export const sendMessage = (text) => {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify({ from: "teacher", text }));
  } else {
    console.log("Cannot send message, connection not open");
  }
};
