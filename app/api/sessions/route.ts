import { NextRequest, NextResponse } from 'next/server';
import { getSessionsCollection } from '../../../models/Session';
import { type Session } from '../../../types';

export async function GET() {
  try {
    const collection = await getSessionsCollection();
    const sessions = await collection.find({}).sort({ startedAt: -1 }).toArray();
    return NextResponse.json(sessions);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sessions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session: Session = await request.json();
    const collection = await getSessionsCollection();
    await collection.insertOne(session);
    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    console.error('Error creating session:', error);
    return NextResponse.json(
      { error: 'Failed to create session' },
      { status: 500 }
    );
  }
}

