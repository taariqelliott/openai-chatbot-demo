# OpenAI Chatbot Demo

**A simple React chat app connects to OpenAI's API, allowing users to send prompts and receive contextual responses.**

---

## What It Does

- Send messages and get AI responses with past context
- View chat history in a sidebar
- Supports markdown formatting
- Clear conversations with one click
- Responsive design that works on any screen

---

## Built With

- **React 19** + TypeScript
- **Vite**
- **Tailwind CSS**
- **OpenAI API**
- **React Markdown**
- **Lucide React**

---

## Getting Started

### Prerequisites

- Node.js v18+
- An OpenAI API key

### Setup Steps

<!-- markdownlint-disable MD029 -->
1. **Clone and install**

```bash
git clone https://github.com/taariqelliott/openai-chatbot-demo.git
cd openai-chatbot-demo

# Choose your package manager:
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

2. **Add your API key**

Create a `.env` file in the project root. This keeps sensitive values (like API keys) out of your source code.

```bash
VITE_OPENAI_API_KEY="your_openai_api_key_here"
VITE_OPENAI_CHAT_COMPLETION_ENDPOINT="https://api.openai.com/v1/chat/completions"
```

3. **Run it**

```bash
# Choose your package manager:
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun run dev
```

4. **Open** `http://localhost:5173` in your browser
<!-- markdownlint-enable MD029 -->

---

## ⚠️ Security Note

**This demo is for development/demonstration purposes only.**

The current implementation exposes the API key in the frontend bundle, which is **not secure for production use**. In a production environment, you should:

- **Use a backend proxy** to handle API calls server-side
- Store API keys securely on the backend (using environment variables or secrets management)
- Implement authentication and rate limiting
- Never expose API keys in client-side code

Example production architecture:

```text
User → React Frontend → Your Backend Server → OpenAI API
                        (API key stored here)
```

**How it works:**

1. User sends a message in the React app
2. React app calls **your backend API** (e.g., `/api/chat`)
3. **Your backend** uses the OpenAI API key (stored in server environment variables) to call OpenAI
4. Your backend returns the response to the React app
5. The API key **never** reaches the browser

---

## How to Use

Type your message in the input box and hit Enter or click send. Your chat history appears in the left sidebar. Click "Clear" to start a new conversation.

---

## Project Structure

```text
openai-chatbot-demo/
├── src/
│   ├── App.tsx                    # Main chat UI
│   ├── hooks/
│   │   └── useOpenAIService.ts    # OpenAI integration
│   ├── main.tsx                   # App entry
│   └── index.css                  # Styles
├── .env                           # Your API key (keep private)
└── package.json
```

---

## Environment Variables

- `VITE_OPENAI_API_KEY`: Your OpenAI API key (required)
- `VITE_OPENAI_CHAT_COMPLETION_ENDPOINT`: OpenAI chat completions endpoint (required)

**⚠️ Remember:** Never commit your `.env` file to version control. To keep it safe from being committed, add any files’ names to your `.gitignore` file.

---

## License

MIT
