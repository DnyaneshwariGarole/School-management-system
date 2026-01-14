import { WebSocketServer } from "ws";

// WebSocket broker on port 8082
const wss = new WebSocketServer({ port: 8082 });
console.log("Central WebSocket broker running on ws://localhost:8082");
// console.log('Teacher chat WebSocket running on ws://localhost:8083');

// Keep track of connected clients
const clients = {
  parent: new Set(),
  teacher: new Set(),
};

wss.on("connection", (ws) => {
  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg.toString());

      // Register client role
      if (data.type === "register") {
        if (data.role === "parent") clients.parent.add(ws);
        if (data.role === "teacher") clients.teacher.add(ws);
        console.log(`Registered ${data.role} client. Parent: ${clients.parent.size}, Teacher: ${clients.teacher.size}`);
        return;
      }

      // Forward messages to opposite role
      if (data.from === "parent") {
        clients.teacher.forEach((t) => t.send(JSON.stringify(data)));
      } else if (data.from === "teacher") {
        clients.parent.forEach((p) => p.send(JSON.stringify(data)));
      }

    } catch (err) {
      console.error("Message parsing error:", err);
    }
  });

  ws.on("close", () => {
    clients.parent.delete(ws);
    clients.teacher.delete(ws);
    console.log("Client disconnected");
  });

  ws.on("error", (err) => {
    console.error("WebSocket error:", err);
  });
});
