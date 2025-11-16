
import { storageService } from './storageService';
import { type Message, type Suggestion, type Session } from '../types';

const USE_REAL_API = false; 

const generateMockSuggestions = (prompt: string): string[] => {
    if (prompt.toLowerCase().includes("react")) {
        return ["What are React Hooks?", "Explain the virtual DOM.", "How does state work in React?"];
    }
    if (prompt.toLowerCase().includes("japan")) {
        return ["What's the best time to visit Tokyo?", "Suggest a 7-day itinerary.", "How to use the JR Pass?"];
    }
    return ["Tell me more.", "Can you elaborate on that?", "What's the next step?"];
};

async function* mockStreamResponse(prompt: string): AsyncGenerator<any, void, unknown> {
    const requestStart = Date.now();
    yield { type: 'start', requestStart };

    await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300)); // Simulate TTFT
    const firstTokenAt = Date.now();
    yield { type: 'firstTokenAt', firstTokenAt };

    const fullText = `This is a mock response to your prompt: "${prompt}". I am streaming this text token by token to demonstrate the user experience.`;
    const words = fullText.split(' ');
    
    for (const word of words) {
        await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 100));
        yield { type: 'token', text: ` ${word}` };
    }

    const suggestions = generateMockSuggestions(prompt);
    const completedAt = Date.now();
    yield { type: 'done', fullText, suggestions, completedAt };
}

async function* streamRealResponse(prompt: string): AsyncGenerator<any, void, unknown> {
    console.warn("Attempting to use real API, but it's not implemented in this mock environment.");

    yield { type: 'start', requestStart: Date.now() };
    await new Promise(resolve => setTimeout(resolve, 500));
    yield { type: 'firstTokenAt', firstTokenAt: Date.now() };
    yield { type: 'token', text: 'Real API response would stream here.' };
    await new Promise(resolve => setTimeout(resolve, 500));
    yield { 
        type: 'done', 
        fullText: 'Real API response would stream here.', 
        suggestions: ['Suggestion from real API'], 
        completedAt: Date.now() 
    };
}


class ChatService {
    
    async startChatSession(userId: string): Promise<Session> {
        const newSession: Session = {
            _id: `session_${userId}_${Date.now()}`,
            userId,
            startedAt: Date.now(),
            model: 'gemini-2.5-flash-mock'
        };
        await storageService.addSession(newSession);
        return newSession;
    }

    async sendMessage(
        userId: string, 
        sessionId: string, 
        prompt: string,
        onStreamUpdate: (chunk: any) => void
    ) {
        // 1. Persist user message
        const userMessage: Message = {
            _id: `msg_${Date.now()}`,
            sessionId,
            userId,
            role: 'user',
            text: prompt,
            wordCount: prompt.split(' ').length,
            tokenEst: Math.ceil(prompt.length / 4)
        };
        await storageService.addMessage(userMessage);

        const stream = USE_REAL_API ? streamRealResponse(prompt) : mockStreamResponse(prompt);

        // 2. Stream and process assistant response
        for await (const chunk of stream) {
            onStreamUpdate(chunk);
        }
    }

    async persistAssistantMessage(
        userId: string,
        sessionId: string,
        fullText: string,
        suggestions: string[],
        timings: { requestStart: number, firstTokenAt: number, completedAt: number }
    ): Promise<Message> {
        const assistantMessageId = `msg_${Date.now() + 1}`;
        const generatedAt = Date.now();

        const newSuggestions: Suggestion[] = suggestions.map((text, i) => ({
            _id: `sugg_${assistantMessageId}_${i}`,
            sessionId,
            messageId: assistantMessageId,
            text,
            rating: null,
            clicked: false,
            clickedAt: null,
            generatedAt,
        }));
        
        await storageService.addSuggestions(newSuggestions);

        const assistantMessage: Message = {
            _id: assistantMessageId,
            sessionId,
            userId,
            role: 'assistant',
            text: fullText,
            wordCount: fullText.split(' ').length,
            tokenEst: Math.ceil(fullText.length / 4),
            timings: {
                requestStart: timings.requestStart,
                firstTokenAt: timings.firstTokenAt,
                completedAt: timings.completedAt,
            },
            suggestions: newSuggestions,
        };

        await storageService.addMessage(assistantMessage);
        return assistantMessage;
    }

    async handleSuggestionClick(suggestion: Suggestion) {
        const updatedSuggestion = { ...suggestion, clicked: true, clickedAt: Date.now() };
        await storageService.updateSuggestion(updatedSuggestion);
    }
    
    async rateSuggestion(suggestion: Suggestion, rating: 'up' | 'down' | null) {
        const updatedSuggestion = { ...suggestion, rating };
        await storageService.updateSuggestion(updatedSuggestion);
    }
}

export const chatService = new ChatService();
