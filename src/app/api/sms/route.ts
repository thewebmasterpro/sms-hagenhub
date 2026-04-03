import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    // Authenticate via Bearer token
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Missing or invalid authorization header" },
        { status: 401 }
      );
    }

    const token = authHeader.slice(7);

    const apiKey = await prisma.apiKey.findUnique({
      where: { key: token },
      include: { user: true },
    });

    if (!apiKey || !apiKey.active) {
      return NextResponse.json(
        { error: "Invalid or inactive API key" },
        { status: 401 }
      );
    }

    // Update lastUsed
    await prisma.apiKey.update({
      where: { id: apiKey.id },
      data: { lastUsed: new Date() },
    });

    const userId = apiKey.userId;
    const { phone, message, deviceId } = await request.json();

    if (!phone || !message) {
      return NextResponse.json(
        { error: "phone and message are required" },
        { status: 400 }
      );
    }

    // Find or create contact
    let contact = await prisma.contact.findFirst({
      where: { userId, phone },
    });

    if (!contact) {
      contact = await prisma.contact.create({
        data: {
          userId,
          name: phone,
          phone,
        },
      });
    }

    // Find or create conversation
    let conversation = await prisma.conversation.findFirst({
      where: { userId, contactId: contact.id },
    });

    if (!conversation) {
      conversation = await prisma.conversation.create({
        data: {
          userId,
          contactId: contact.id,
        },
      });
    }

    // Create outbound message
    const msg = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        deviceId: deviceId ?? null,
        direction: "outbound",
        body: message,
        status: "pending",
      },
    });

    // Update conversation
    await prisma.conversation.update({
      where: { id: conversation.id },
      data: {
        lastMessage: message,
        lastMessageAt: new Date(),
      },
    });

    return NextResponse.json(
      {
        success: true,
        messageId: msg.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("SMS API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
