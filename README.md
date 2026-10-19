<h1 align="center">
  <img src="https://img.shields.io/badge/Perplexicity-AI%20Search%20Assistant-6366f1?style=for-the-badge&logo=openai&logoColor=white" alt="Perplexicity Banner" />
</h1>

<p align="center">
  <strong>An AI-powered conversational search assistant — built like Perplexity AI</strong><br/>
  Ask anything. Get real-time, web-grounded, context-aware answers.
</p>

<p align="center">
  <a href="https://shrijiperplexicity.onrender.com/" target="_blank">
    <img src="https://img.shields.io/badge/🚀%20Live%20Demo-shrijiperplexicity.onrender.com-6366f1?style=for-the-badge" alt="Live Demo" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React.js-20232A?style=flat-square&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Redux%20Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white" />
  <img src="https://img.shields.io/badge/Google%20Gemini-4285F4?style=flat-square&logo=google&logoColor=white" />
</p>

---

## 🔍 What is Perplexicity?

**Perplexicity** is a full-stack, AI-powered search assistant inspired by [Perplexity AI](https://www.perplexity.ai/). It allows users to have intelligent, multi-turn conversations where the AI can **search the web in real time** to provide accurate, up-to-date answers — going far beyond what a standard LLM can do with its training cutoff.

Instead of static responses, Perplexicity uses **LangChain agents** backed by **Google Gemini** and **Tavily's real-time search API** to autonomously decide when to look something up on the internet and synthesize the results into a coherent, sourced answer.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🤖 **AI Agent with Web Search** | LangChain agent autonomously invokes the Tavily search tool for real-time, grounded answers |
| 🔄 **Multi-turn Conversations** | Full chat history is preserved per session and sent as context for every new query |
| 🏷️ **Auto Chat Titling** | Gemini LLM auto-generates a concise title for each new conversation based on the first message |
| 🔐 **JWT Authentication** | Secure user registration and login with JWT-based session management |
| 🗂️ **Persistent Chat History** | All chats and messages stored in MongoDB, accessible across sessions |
| 🗑️ **Chat Management** | Users can view, continue, and delete their previous conversations |
| ⚡ **Real-time Updates** | Socket.IO integration for live message streaming |
| 🌐 **Global State Management** | Redux Toolkit manages auth state, chat list, and message history across the app |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React.js** | Component-based UI with dynamic rendering |
| **Redux Toolkit** | Global state management for auth, chats, and messages |
| **Tailwind CSS** | Utility-first styling for a clean, responsive UI |
| **Socket.IO Client** | Real-time bidirectional communication |
| **Vite** | Fast dev server and build tooling |

### Backend
| Technology | Purpose |
|---|---|
| **Node.js + Express.js** | REST API server with structured routing and middleware |
| **MongoDB + Mongoose** | NoSQL database for users, chats, and messages |
| **LangChain** | AI agent framework — orchestrates tool use and conversation flow |
| **Google Gemini (`gemini-flash-latest`)** | Core LLM for generating responses and chat titles |
| **Tavily API** | Real-time internet search tool called by the LangChain agent |
| **JWT** | Stateless authentication and route protection |
| **Socket.IO** | WebSocket server for live updates |

---

## 🏗️ System Architecture

```
User Browser
     │
     ▼
┌────────────────────┐        ┌──────────────────────────┐
│   React Frontend   │◄──────►│   Express.js REST API    │
│  (Redux + Socket)  │        │   + Socket.IO Server     │
└────────────────────┘        └────────────┬─────────────┘
                                           │
                              ┌────────────▼─────────────┐
                              │     LangChain Agent      │
                              │  (Google Gemini LLM)     │
                              └────────────┬─────────────┘
                                           │ Tool Call
                              ┌────────────▼─────────────┐
                              │      Tavily Search API   │
                              │  (Real-time Web Search)  │
                              └──────────────────────────┘
                                           │
                              ┌────────────▼─────────────┐
                              │         MongoDB          │
                              │  Users | Chats | Msgs   │
                              └──────────────────────────┘
```

---

## 📁 Project Structure

```
Perplexicity/
├── Day130/                   # Final production version
│   ├── Frontend/
│   │   ├── src/
│   │   │   ├── features/
│   │   │   │   ├── auth/     # Login, Register, auth slice
│   │   │   │   └── chat/     # Chat UI, message list, socket service
│   │   │   └── app/          # Redux store, routing
│   │   └── vite.config.js
│   │
│   └── Backend/
│       └── src/
│           ├── controllers/  # chat.controller.js, auth.controller.js
│           ├── models/       # user.model.js, chat.model.js, message.model.js
│           ├── routes/       # API route definitions
│           ├── services/     # ai.service.js, internet.service.js
│           ├── middleware/   # JWT auth middleware
│           ├── sockets/      # Socket.IO event handlers
│           └── validators/   # Input validation
└── README.md
```

---

## 🗄️ Database Schema (MongoDB)

### `User`
```js
{
  name: String,
  email: String (unique),
  password: String (bcrypt hashed),
  timestamps: true
}
```

### `Chat`
```js
{
  user: ObjectId → User,
  title: String,   // Auto-generated by Gemini LLM
  timestamps: true
}
```

### `Message`
```js
{
  chat: ObjectId → Chat,
  role: "user" | "ai",
  content: String,
  timestamps: true
}
```

---

## 🤖 How the AI Agent Works

1. **User sends a message** → saved to MongoDB as a `user` role message.
2. **Full chat history** (all prior messages in the thread) is fetched from MongoDB and passed as context to the agent.
3. **LangChain agent** (powered by `gemini-flash-latest`) evaluates the query:
   - If real-time data is needed → **autonomously calls the Tavily `searchInternet` tool**
   - Otherwise → responds directly from its knowledge
4. **AI response** is saved to MongoDB as an `ai` role message and returned to the client.
5. **Auto-title**: On the first message of a new chat, a separate Gemini call generates a 2–4 word title for the sidebar.

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js v18+
- MongoDB instance (local or Atlas)
- API keys: **Google Gemini** and **Tavily**

### Backend Setup
```bash
cd Day130/Backend
npm install
```

Create a `.env` file in `Day130/Backend/`:
```env
GEMINI_API_KEY=your_gemini_key
TAVILY_API_KEY=your_tavily_key
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
PORT=3000
```

```bash
npm run dev
```

### Frontend Setup
```bash
cd Day130/Frontend
npm install
npm run dev
```

---

## 🔑 Key Implementation Highlights

- **LangChain Tool Agent**: Built using `createAgent` with a custom `searchInternet` tool backed by Tavily. The agent autonomously decides when to invoke a live search vs. answering from its own knowledge.
- **Context-aware responses**: Every API call passes the complete conversation history, enabling true multi-turn Q&A with memory.
- **Persistent chat storage**: MongoDB schemas link users → chats → messages with proper ObjectId references, enabling full conversation retrieval across sessions.
- **JWT-secured routes**: All chat and message endpoints are protected by a JWT middleware that validates the token before any database operation.
- **Redux Toolkit slices**: Separate slices for `auth` and `chat` keep global state normalized, predictable, and easy to debug with Redux DevTools.
- **Date-aware system prompt**: The system prompt injects the current IST date/time so the agent formulates accurate, time-sensitive search queries (e.g., "latest cricket scores October 2026").

---

## 🌐 Live Demo

👉 **[https://shrijiperplexicity.onrender.com/](https://shrijiperplexicity.onrender.com/)**

> ⚠️ Hosted on Render's free tier — may take 30–60 seconds to cold-start if the instance has been inactive.

---

## 👤 Author

**Aryan** — Full Stack Developer  
Built as part of a 130-day full-stack development journey 🚀

[![GitHub](https://img.shields.io/badge/GitHub-aryan2394-181717?style=flat-square&logo=github)](https://github.com/aryan2394)

