import { getDb } from '../lib/mongodb';
import { type Suggestion } from '../types';
import { Collection } from 'mongodb';

export async function getSuggestionsCollection(): Promise<Collection<Suggestion>> {
  const db = await getDb();
  return db.collection<Suggestion>('suggestions');
}

