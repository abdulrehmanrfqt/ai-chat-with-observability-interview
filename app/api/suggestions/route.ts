import { NextRequest, NextResponse } from 'next/server';
import { getSuggestionsCollection } from '../../../models/Suggestion';
import { type Suggestion } from '../../../types';

export async function GET() {
  try {
    const collection = await getSuggestionsCollection();
    const suggestions = await collection.find({}).toArray();
    return NextResponse.json(suggestions);
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch suggestions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const suggestions: Suggestion[] = Array.isArray(body) ? body : [body];
    const collection = await getSuggestionsCollection();
    await collection.insertMany(suggestions);
    return NextResponse.json(suggestions, { status: 201 });
  } catch (error) {
    console.error('Error creating suggestions:', error);
    return NextResponse.json(
      { error: 'Failed to create suggestions' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const suggestion: Suggestion = await request.json();
    const collection = await getSuggestionsCollection();
    await collection.updateOne(
      { _id: suggestion._id },
      { $set: suggestion }
    );
    return NextResponse.json(suggestion);
  } catch (error) {
    console.error('Error updating suggestion:', error);
    return NextResponse.json(
      { error: 'Failed to update suggestion' },
      { status: 500 }
    );
  }
}

