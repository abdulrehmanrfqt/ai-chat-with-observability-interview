import { getDb } from '../lib/mongodb';
import { type User } from '../types';
import { Collection } from 'mongodb';

export async function getUsersCollection(): Promise<Collection<User>> {
  const db = await getDb();
  return db.collection<User>('users');
}

