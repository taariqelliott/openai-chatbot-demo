# OpenAI Chatbot Demo

A lightweight AI-integrated web application built with React, TypeScript, and Vite. Users can input prompts, submit them to OpenAI's API, and receive responses in a clean, modern chat interface.

## Features

- ✅ Prompt input with submit button
- ✅ OpenAI API integration (GPT-4o-mini)
- ✅ Dynamic message display with markdown support
- ✅ Error handling and loading states
- ✅ Chat history sidebar with past prompts
- ✅ Clear chat functionality
- ✅ Responsive UI with warm color scheme
- ✅ Auto-scroll to latest messages

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **OpenAI API** for AI responses
- **React Markdown** for message rendering
- **Lucide React** for icons

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm, yarn, pnpm, or bun
- OpenAI API key

### Installation

1. Clone the repository:

```bash
git clone https://github.com/taariqelliott/openai-chatbot-demo.git
cd openai-chatbot-demo
```

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

1. Create a `.env` file in the root directory:

```bash
VITE_OPENAI_API_KEY="your_openai_api_key_here"
```

1. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun run dev
```

1. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```text
openai-chatbot-demo/
├── src/
│   ├── App.tsx              # Main chat interface component
│   ├── hooks/
│   │   └── useOpenAIService.ts  # OpenAI API integration hook
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── .env                     # Environment variables (not committed)
├── package.json
└── README.md
```

## Usage

1. Type your message in the input field at the bottom
2. Click the send button or press Enter to submit
3. The AI response will appear in the chat
4. View past prompts in the collapsible sidebar on the left
5. Use the "Clear" button to reset the conversation

## Environment Variables

- `VITE_OPENAI_API_KEY`: "Your OpenAI API key (required)"

## License

MIT
