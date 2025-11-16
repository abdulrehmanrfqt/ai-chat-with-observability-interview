import { getDb } from '../lib/mongodb';
import { type Session } from '../types';
import { Collection } from 'mongodb';

export async function getSessionsCollection(): Promise<Collection<Session>> {
  const db = await getDb();
  return db.collection<Session>('sessions');
}

