import { NextResponse } from 'next/server';
import { getUsersCollection } from '../../../models/User';
import { getSessionsCollection } from '../../../models/Session';
import { getMessagesCollection } from '../../../models/Message';
import { getSuggestionsCollection } from '../../../models/Suggestion';
import { type User, type Session, type Message, type Suggestion } from '../../../types';

export async function POST() {
  try {
    const usersCollection = await getUsersCollection();
    const sessionsCollection = await getSessionsCollection();
    const messagesCollection = await getMessagesCollection();
    const suggestionsCollection = await getSuggestionsCollection();

    // Check if data already exists
    const existingUsers = await usersCollection.countDocuments();
    if (existingUsers > 0) {
      return NextResponse.json({ message: 'Data already seeded' });
    }

    const users: User[] = [
      { _id: 'user_1', name: 'Alice' },
      { _id: 'user_2', name: 'Bob' },
    ];

    const sessions: Session[] = [];
    const messages: Message[] = [];
    const suggestions: Suggestion[] = [];
    
    const conversations = [
      { user: users[0], topic: 'learning React', count: 20 },
      { user: users[1], topic: 'planning a trip to Japan', count: 20 },
    ];

    let messageIdCounter = 0;
    
    conversations.forEach(({ user, topic, count }) => {
      for(let i = 0; i < count / 2; i++) {
        const sessionId = `session_${user._id}_${i}`;
        sessions.push({ 
          _id: sessionId, 
          userId: user._id, 
          startedAt: Date.now() - (i * 3600000), 
          model: 'gemini-2.5-flash' 
        });

        const userMessageId = `msg_${messageIdCounter++}`;
        const userRequestStart = Date.now() - (i * 3600000) - 10000;
        messages.push({
          _id: userMessageId,
          sessionId: sessionId,
          userId: user._id,
          role: 'user',
          text: `Tell me more about ${topic}.`,
          wordCount: 5,
          tokenEst: 4,
        });

        const assistantMessageId = `msg_${messageIdCounter++}`;
        const firstTokenAt = userRequestStart + 200 + Math.random() * 300;
        const completedAt = firstTokenAt + 1000 + Math.random() * 2000;
        const assistantMessage: Message = {
          _id: assistantMessageId,
          sessionId,
          userId: user._id,
          role: 'assistant',
          text: `Of course! When it comes to ${topic}, a key concept is state management. It's crucial for building complex applications.`,
          wordCount: 20,
          tokenEst: 15,
          timings: {
            requestStart: userRequestStart,
            firstTokenAt,
            completedAt,
          },
          suggestions: []
        };
        
        const suggestionTexts = topic.toLowerCase().includes('react') 
          ? [`What is state management?`, `Compare hooks and classes.`, `Show me a code example.`]
          : [`What's the best time to visit Tokyo?`, `Suggest a 7-day itinerary.`, `How to use the JR Pass?`];
        
        for (let j = 0; j < 3; j++) {
          const suggestionId = `sugg_${assistantMessageId}_${j}`;
          const isClicked = Math.random() > 0.7;
          const suggestion: Suggestion = {
            _id: suggestionId,
            sessionId,
            messageId: assistantMessageId,
            text: suggestionTexts[j],
            rating: isClicked ? (Math.random() > 0.6 ? 'up' : 'down') : null,
            clicked: isClicked,
            clickedAt: isClicked ? completedAt + Math.random() * 5000 : null,
            generatedAt: completedAt,
          };
          suggestions.push(suggestion);
          assistantMessage.suggestions!.push(suggestion);
        }
        messages.push(assistantMessage);
      }
    });

    // Insert all data
    await usersCollection.insertMany(users);
    await sessionsCollection.insertMany(sessions);
    await messagesCollection.insertMany(messages);
    await suggestionsCollection.insertMany(suggestions);

    // Create indexes for better performance
    await sessionsCollection.createIndex({ userId: 1 });
    await sessionsCollection.createIndex({ startedAt: -1 });
    await messagesCollection.createIndex({ sessionId: 1 });
    await messagesCollection.createIndex({ userId: 1 });
    await suggestionsCollection.createIndex({ messageId: 1 });
    await suggestionsCollection.createIndex({ sessionId: 1 });

    return NextResponse.json({ 
      message: 'Data seeded successfully',
      counts: {
        users: users.length,
        sessions: sessions.length,
        messages: messages.length,
        suggestions: suggestions.length
      }
    });
  } catch (error) {
    console.error('Error seeding data:', error);
    return NextResponse.json(
      { error: 'Failed to seed data' },
      { status: 500 }
    );
  }
}

