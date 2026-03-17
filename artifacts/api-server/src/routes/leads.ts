import { Router, type IRouter } from "express";
import { db, leadsTable } from "@workspace/db";
import { CaptureLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/leads", async (req, res) => {
  const parsed = CaptureLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed", details: parsed.error.issues });
    return;
  }
  const { name, email, phone, clinic, city, message, leadType } = parsed.data;
  const [lead] = await db.insert(leadsTable).values({
    name,
    email,
    phone: phone ?? null,
    clinic: clinic ?? null,
    city: city ?? null,
    message: message ?? null,
    leadType,
  }).returning();

  res.status(201).json(lead);
});

router.get("/leads", async (_req, res) => {
  const leads = await db.select().from(leadsTable).orderBy(leadsTable.createdAt);
  res.json(leads);
});

export default router;
