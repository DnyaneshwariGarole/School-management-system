
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8082 });

const clients = {
  parent: new Set(),
  teacher: new Set(),
};

wss.on("connection", (ws, req) => {
  // Expect client to send a type message first: { type: "parent" } or { type: "teacher" }
  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg.toString());

      if (data.type === "register") {
        if (data.role === "parent") clients.parent.add(ws);
        if (data.role === "teacher") clients.teacher.add(ws);
        return;
      }

      // Forward message to opposite role
      if (data.from === "parent") {
        clients.teacher.forEach((t) => t.send(JSON.stringify(data)));
      } else if (data.from === "teacher") {
        clients.parent.forEach((p) => p.send(JSON.stringify(data)));
      }
    } catch (err) {
      console.error(err);
    }
  });

  ws.on("close", () => {
    clients.parent.delete(ws);
    clients.teacher.delete(ws);
  });
});

console.log("Central WebSocket broker running on ws://localhost:8082");
