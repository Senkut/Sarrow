import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok yes works" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));