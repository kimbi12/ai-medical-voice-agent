import type { NextApiRequest, NextApiResponse } from "next";
import { db } from "@/config/db";
import { SessionChatTable } from "@/config/schema";

type Data = {
  message?: string;
  error?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const {
    id,
    userId,
    doctorId,
    userName = "unknown",
    userAge = 0,
    complaints = "",
    symptoms = "",
    agentPrompt,
  } = req.body;

  if (!id || !userId || !doctorId || !agentPrompt) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    await db.insert(SessionChatTable).values({
      id,
      userId,
      doctorId,
      userName,
      userAge: Number(userAge),
      complaints,
      symptoms,
      agentPrompt,
      createdAt: new Date(),
    });

    return res.status(200).json({ message: "Session info saved successfully" });
  } catch (error) {
    console.error("Failed to save session info:", error);
    return res.status(500).json({ error: "Failed to save session info" });
  }
}
