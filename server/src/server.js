import app from "./app.js";
import env from "./config/env.js";
import pool from "./config/db.js";

const PORT = env.PORT || 5001;

async function startServer() {
  try {
    // Test DB connection before starting server
    await pool.query("SELECT 1");
    console.log("✅ Database connection successful");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Database connection failed");
    console.error(err.message);
    process.exit(1); // Stop server if DB fails
  }
}

startServer();
