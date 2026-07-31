import express from "express";
import { db } from "@repo/db";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Server Running");
});

app.get("/users", async (req, res) => {
  try {
    const users = await db.website.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.post("/website", (req, res) => {
  // Handle website creation
  db.website.create({
    data: {
      url: req.body.url,
      timeAdded: Date.now().toString()
    }
  })
});

app.post("/status/:website_id", (req, res) => {
  // Handle status check
});

app.listen(3002, () => {
  console.log("Server is running at port 3000");
});