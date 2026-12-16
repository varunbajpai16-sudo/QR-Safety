
import "dotenv/config";
import app from "./app.js";
import { connectToDatabase } from "./Db/Db_Connection.js";

const PORT = process.env.PORT || 5000;

// 🚀 Start RakshTag Backend
const startServer = async () => {
  try {
    console.log("\n🛡️  Welcome to RakshTag Backend!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    // 🗄️ Connect to Database
    console.log("⏳ Connecting to MongoDB...");
    await connectToDatabase();
    console.log("✅ MongoDB connected successfully!");

    // ❤️ Health Check Route
    app.get("/", (req, res) => {
      res.status(200).json({
        success: true,
        message: "🛡️ RakshTag Backend is running!",
        status: "Healthy",
        timestamp: new Date().toISOString(),
      });
    });

    // 🌐 Start Server
    app.listen(PORT, () => {
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log(`🚀 Server running on port: ${PORT}`);
      console.log(`🌍 Local URL: http://localhost:${PORT}`);
      console.log("🛡️  RakshTag Backend is ready!");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
    });

  } catch (error) {
    console.error("\n❌ Failed to start RakshTag Backend!");
    console.error("🔴 Error:", error.message);
    process.exit(1);
  }
};

startServer();
