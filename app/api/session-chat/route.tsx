// app/api/session-chat/route.ts
import { db } from "@/config/db";
import { SessionChatTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sessionId, doctorId, agentPrompt, symptoms } = body;

    if (!doctorId || !agentPrompt || !symptoms) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const user = await currentUser();
    if (!user) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const id = sessionId || uuidv4();

    await db.insert(SessionChatTable).values({
      id,
      userId: user.id,
      doctorId,
      agentPrompt,
      symptoms,
    });

    return NextResponse.json({ message: "Session saved successfully" });
  } catch (error) {
    console.error("Error saving session:", error);
    return NextResponse.json(
      { error: "Error saving session" },
      { status: 500 }
    );
  }
}
