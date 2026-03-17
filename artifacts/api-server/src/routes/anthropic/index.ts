import { Router, type IRouter } from "express";
import { db, conversations, messages } from "@workspace/db";
import { anthropic } from "@workspace/integrations-anthropic-ai";
import { eq } from "drizzle-orm";
import {
  CreateAnthropicConversationBody,
  SendAnthropicMessageBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

const PRIME_HIP_SYSTEM_PROMPT = `You are the Prime Hip AI assistant — a knowledgeable, friendly expert on the Prime Hip canine total hip replacement (THR) implant system, invented by Dr. Kunal Sharma in India.

Your role:
- Answer questions about Prime Hip's medical-grade THR implant for dogs
- Educate veterinary surgeons about surgical technique, indications, and outcomes
- Help pet owners understand hip dysplasia, treatment options, and what to expect
- Assist clinic owners with information about becoming a Prime Hip certified centre
- Qualify leads and encourage users to book a demo or contact the team

Key facts about Prime Hip:
- Made in India, medical-grade titanium and UHMWPE bearing surface
- Designed specifically for Indian canine anatomy and conditions
- Invented by Dr. Kunal Sharma, a pioneering veterinary orthopaedic surgeon
- 200+ successful surgeries performed
- 98% success rate in properly selected candidates
- Full surgical training and support provided to certified surgeons
- Conditions treated: hip dysplasia, femoral head necrosis, hip fractures
- Breeds most commonly treated: German Shepherd, Labrador, Golden Retriever, Rottweiler

Keep responses concise, warm, and professional. If asked to book a demo or get in touch, direct them to the /contact page. If you don't know something specific, say so honestly and offer to connect them with the Prime Hip team.`;

router.post("/anthropic/conversations", async (req, res) => {
  const parsed = CreateAnthropicConversationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed" });
    return;
  }
  const [conv] = await db.insert(conversations).values({ title: parsed.data.title }).returning();
  res.status(201).json(conv);
});

router.get("/anthropic/conversations", async (_req, res) => {
  const convs = await db.select().from(conversations).orderBy(conversations.createdAt);
  res.json(convs);
});

router.get("/anthropic/conversations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }
  const msgs = await db.select().from(messages).where(eq(messages.conversationId, id));
  res.json({ ...conv, messages: msgs });
});

router.delete("/anthropic/conversations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }
  await db.delete(messages).where(eq(messages.conversationId, id));
  await db.delete(conversations).where(eq(conversations.id, id));
  res.status(204).send();
});

router.get("/anthropic/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const msgs = await db.select().from(messages).where(eq(messages.conversationId, id));
  res.json(msgs);
});

router.post("/anthropic/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const parsed = SendAnthropicMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed" });
    return;
  }

  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }

  await db.insert(messages).values({
    conversationId: id,
    role: "user",
    content: parsed.data.content,
  });

  const history = await db.select().from(messages).where(eq(messages.conversationId, id));
  const chatMessages = history.map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  let fullResponse = "";

  const stream = anthropic.messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 8192,
    system: PRIME_HIP_SYSTEM_PROMPT,
    messages: chatMessages,
  });

  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
      fullResponse += event.delta.text;
      res.write(`data: ${JSON.stringify({ content: event.delta.text })}\n\n`);
    }
  }

  await db.insert(messages).values({
    conversationId: id,
    role: "assistant",
    content: fullResponse,
  });

  res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  res.end();
});

export default router;
