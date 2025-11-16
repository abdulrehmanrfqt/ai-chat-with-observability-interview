
import { type User, type Session, type Message, type Suggestion } from '../types';

class StorageService {
  private async apiCall<T>(endpoint: string, options?: RequestInit): Promise<T> {
    try {
      const response = await fetch(endpoint, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`API call failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Error calling API endpoint "${endpoint}":`, error);
      throw error;
    }
  }
  
  // User Methods
  async getUsers(): Promise<User[]> {
    return this.apiCall<User[]>('/api/users');
  }
  
  // Session Methods
  async getSessions(): Promise<Session[]> {
    return this.apiCall<Session[]>('/api/sessions');
  }

  async addSession(session: Session): Promise<void> {
    await this.apiCall<void>('/api/sessions', {
      method: 'POST',
      body: JSON.stringify(session),
    });
  }

  // Message Methods
  async getMessages(): Promise<Message[]> {
    return this.apiCall<Message[]>('/api/messages');
  }

  async addMessage(message: Message): Promise<void> {
    await this.apiCall<void>('/api/messages', {
      method: 'POST',
      body: JSON.stringify(message),
    });
  }

  // Suggestion Methods
  async getSuggestions(): Promise<Suggestion[]> {
    return this.apiCall<Suggestion[]>('/api/suggestions');
  }

  async addSuggestions(suggestions: Suggestion[]): Promise<void> {
    await this.apiCall<void>('/api/suggestions', {
      method: 'POST',
      body: JSON.stringify(suggestions),
    });
  }

  async updateSuggestion(updatedSuggestion: Suggestion): Promise<void> {
    await this.apiCall<void>('/api/suggestions', {
      method: 'PATCH',
      body: JSON.stringify(updatedSuggestion),
    });
  }

  async seedData(): Promise<void> {
    try {
      await this.apiCall<{ message: string }>('/api/seed', {
        method: 'POST',
      });
    } catch (error) {
      console.error('Error seeding data:', error);
      // Don't throw - allow app to continue even if seed fails
    }
  }
}

export const storageService = new StorageService();