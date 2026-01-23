# OpenAI Chatbot Demo

A simple React chat app that connects to OpenAI's API, letting users send prompts and receive AI responses in a clean interface.

---

## What It Does

- Send messages and get AI responses
- View chat history in a sidebar
- Supports markdown formatting
- Clear conversations with one click
- Responsive design that works on any screen

---

## Built With

- **React 19** + TypeScript
- **Vite** (fast build tool)
- **Tailwind CSS** (styling)
- **OpenAI API** (AI responses)
- **React Markdown** (formatted messages)
- **Lucide React** (icons)

---

## Getting Started

**You'll need:**

- Node.js v18+
- An OpenAI API key

**Steps:**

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

1. **Add your API key**

Create a `.env` file:

```bash
VITE_OPENAI_API_KEY="your_openai_api_key_here"
```

1. **Run it**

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

1. **Open** `http://localhost:5173` in your browser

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

## License

MIT
