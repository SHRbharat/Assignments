import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const { name, address, city, state, contact, image, email_id } = req.body;
      const newSchool = await prisma.school.create({
        data: { name, address, city, state, contact, image, email_id }
      });
      res.status(201).json({ success: true, data: newSchool });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  } else {
    res.status(405).json({ success: false, message: "Method Not Allowed" });
  }
}
