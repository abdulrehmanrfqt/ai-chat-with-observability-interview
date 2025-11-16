import { NextRequest, NextResponse } from 'next/server';
import { getMessagesCollection } from '../../../models/Message';
import { type Message } from '../../../types';

export async function GET() {
  try {
    const collection = await getMessagesCollection();
    const messages = await collection.find({}).toArray();
    return NextResponse.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const message: Message = await request.json();
    const collection = await getMessagesCollection();
    await collection.insertOne(message);
    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    console.error('Error creating message:', error);
    return NextResponse.json(
      { error: 'Failed to create message' },
      { status: 500 }
    );
  }
}

