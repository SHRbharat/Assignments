// server.js
import express from "express";
import cors from "cors";
import { PrismaClient } from "./src/generated/prisma/index.js";

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Add school API
app.post("/api/addSchool", async (req, res) => {
  try {
    const { name, address, city, state, contact, image, email_id } = req.body;
    const newSchool = await prisma.schools.create({
      data: { name, address, city, state, contact, image, email_id },
    });
    res.json({ success: true, data: newSchool });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to add school" });
  }
});

// Get schools API
app.get("/api/getSchools", async (req, res) => {
  try {
    const schools = await prisma.schools.findMany();
    res.json({ success: true, data: schools });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to fetch schools" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
