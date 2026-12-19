
import "dotenv/config";
import { createServer } from "http";
import app from "./app.js";
import { connectToDatabase } from "./Db/Db_Connection.js";
import { initializeSocket } from "./config/socket.js";

const PORT = process.env.PORT || 5000;

await connectToDatabase();

const httpServer = createServer(app);

// Initialize Socket.IO
initializeSocket(httpServer);

app.get("/", (req, res) => {
  res.send("Hello World! RAKSHTAG Backend is running.");
});

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("🔌 Socket.IO is ready");
});
