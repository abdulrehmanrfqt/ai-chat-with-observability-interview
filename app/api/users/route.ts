import { NextResponse } from 'next/server';
import { getUsersCollection } from '../../../models/User';

export async function GET() {
  try {
    const collection = await getUsersCollection();
    const users = await collection.find({}).toArray();
    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

