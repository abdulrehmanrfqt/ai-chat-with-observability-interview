# AI Chat with Observability

This is a Next.js application for AI chat with analytics dashboard.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (Next.js)                       │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  ChatView    │  │ DashboardView│  │ UserSwitcher │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│         └─────────────────┴─────────────────┘                   │
│                           │                                      │
│                  ┌────────▼────────┐                             │
│                  │  storageService │                             │
│                  │  chatService   │                             │
│                  │ analyticsService│                             │
│                  └────────┬────────┘                             │
└───────────────────────────┼──────────────────────────────────────┘
                            │
                            │ HTTP API Calls
                            │
┌───────────────────────────▼──────────────────────────────────────┐
│                    Next.js API Routes                            │
├─────────────────────────────────────────────────────────────────┤
│  /api/users      /api/sessions  /api/messages  /api/suggestions │
│  /api/seed                                                       │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            │ MongoDB Driver
                            │
┌───────────────────────────▼──────────────────────────────────────┐
│                         MongoDB                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  Users   │  │ Sessions │  │ Messages │  │Suggestions│      │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │
└─────────────────────────────────────────────────────────────────┘
```

## Quick Start

**Prerequisites:** Node.js 18+ and npm/pnpm

### Single Command Setup

```bash
# Install dependencies, set up environment, and start the app
npm install && \
echo "MONGODB_URI=mongodb://localhost:27017" > .env.local && \
echo "MONGODB_DB_NAME=ai-chat" >> .env.local && \
npm run dev
```

**Note:** Make sure MongoDB is running locally on `mongodb://localhost:27017` before starting the app.

### Manual Setup

1. **Install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Set up MongoDB:**
   - **Option A: Local MongoDB**: Install and run MongoDB locally, then use `mongodb://localhost:27017`
   - **Option B: MongoDB Atlas**: Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and get your connection string

3. **Create `.env.local` file:**
   ```env
   MONGODB_URI=mongodb://localhost:27017
   # or for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
   
   # Optional: Database name (defaults to 'ai-chat')
   MONGODB_DB_NAME=ai-chat
   
   # Optional: Gemini API Key (defaults to mock mode)
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

   The application will automatically seed initial data on first load.

## Project Structure

```
├── app/
│   ├── api/              # Next.js API routes
│   │   ├── messages/     # Message CRUD operations
│   │   ├── sessions/     # Session management
│   │   ├── suggestions/ # Suggestion ratings
│   │   ├── users/        # User management
│   │   └── seed/         # Database seeding
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page component
├── components/
│   ├── charts/           # Analytics charts
│   ├── shared/           # Shared components
│   ├── ChatView.tsx      # Chat interface
│   ├── DashboardView.tsx # Analytics dashboard
│   ├── MessageBubble.tsx # Message display
│   ├── SuggestionChip.tsx # Suggestion buttons
│   └── UserSwitcher.tsx  # User selection
├── hooks/
│   └── useChat.ts        # Chat state management
├── lib/
│   └── mongodb.ts        # MongoDB connection
├── models/               # MongoDB models
├── services/             # Business logic
│   ├── analyticsService.ts
│   ├── chatService.ts
│   └── storageService.ts
└── types.ts              # TypeScript types
```

## Features

- 💬 **AI Chat Interface**: Interactive chat with message history
- 📊 **Analytics Dashboard**: Real-time metrics and charts
- 👥 **Multi-User Support**: Switch between different users
- 💡 **Smart Suggestions**: Rate and interact with AI suggestions
- 📈 **Observability**: Track latency, volume, and user engagement

## Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 15
- **UI**: React 19, Tailwind CSS, Lucide Icons
- **Database**: MongoDB
- **Language**: TypeScript
