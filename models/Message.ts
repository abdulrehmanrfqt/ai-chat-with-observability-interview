import { getDb } from '../lib/mongodb';
import { type Message } from '../types';
import { Collection } from 'mongodb';

export async function getMessagesCollection(): Promise<Collection<Message>> {
  const db = await getDb();
  return db.collection<Message>('messages');
}

