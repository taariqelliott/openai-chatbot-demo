import {
  Bot,
  Loader2,
  MessageSquare,
  PanelLeft,
  PanelLeftClose,
  Send,
  Trash2,
  User,
} from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Markdown from "react-markdown";
import useOpenAIService from "./hooks/useOpenAIService";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { messages, sendMessage, openAIError, isLoading, clearChat } =
    useOpenAIService();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const userPrompts = messages.filter((msg) => msg.sender === "user");

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (input.trim() === "" || isLoading) return;
    sendMessage(input);
    setInput("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-stone-900">
      <aside
        className={`flex flex-col border-r border-stone-700 bg-stone-800 transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-0"
        } overflow-hidden`}
      >
        <div className="flex h-14 items-center justify-between border-b border-stone-700 px-4">
          <h2 className="text-sm font-medium text-stone-300">Prompt History</h2>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded p-1 text-stone-400 transition-colors hover:bg-stone-700 hover:text-stone-200"
          >
            <PanelLeftClose className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {userPrompts.length === 0 ? (
            <p className="px-2 py-4 text-center text-xs text-stone-500">
              No prompts yet
            </p>
          ) : (
            <ul className="space-y-1">
              {userPrompts.map((prompt) => (
                <li key={prompt.index}>
                  <div className="flex items-start gap-2 rounded-lg px-3 py-2 text-sm text-stone-300 transition-colors hover:bg-stone-700 cursor-pointer">
                    <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                    <span className="line-clamp-2">{prompt.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-14 items-center justify-between border-b border-stone-700 bg-stone-800 px-4">
          <div className="flex items-center gap-3">
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="rounded p-1.5 text-stone-400 transition-colors hover:bg-stone-700 hover:text-stone-200"
              >
                <PanelLeft className="h-5 w-5" />
              </button>
            )}
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-purple-500 to-lime-600">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-lg font-semibold text-stone-100">
                OpenAI Chatbot Demo
              </h1>
            </div>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearChat}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-stone-400 transition-colors hover:bg-stone-700 hover:text-stone-200"
            >
              <Trash2 className="h-4 w-4" />
              Clear
            </button>
          )}
        </header>

        {/* Messages Area */}
        <main
          className={`flex-1 min-h-0 overflow-y-auto px-4 py-6 ${
            messages.length === 0 ? "flex" : ""
          }`}
        >
          <div
            className={`mx-auto max-w-2xl ${
              messages.length === 0
                ? "flex flex-col items-center justify-center w-full"
                : "space-y-4"
            }`}
          >
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10 ring-1 ring-purple-500/20">
                  <Bot className="h-8 w-8 text-purple-400" />
                </div>
                <h2 className="mb-2 text-xl font-medium text-stone-200">
                  How can I help you today?
                </h2>
                <p className="max-w-sm text-sm text-stone-500">
                  Type a message below to start a conversation with the AI
                  assistant.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.index}
                  className={`flex gap-3 ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-purple-500 to-lime-600 shadow-sm">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.sender === "user"
                        ? "bg-lime-500 text-stone-700"
                        : "bg-stone-800 text-stone-100"
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">
                      <Markdown>{msg.text}</Markdown>
                    </p>
                    <p
                      className={`mt-1 text-[11px] ${
                        msg.sender === "user"
                          ? "text-stone-700"
                          : "text-stone-500"
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                  {msg.sender === "user" && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-stone-600 shadow-sm">
                      <User className="h-4 w-4 text-lime-400" />
                    </div>
                  )}
                </div>
              ))
            )}

            {isLoading && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-purple-500 to-lime-600 shadow-sm">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-stone-800 px-4 py-3 ring-1 ring-stone-700">
                  <Loader2 className="h-4 w-4 animate-spin text-lime-500" />
                  <span className="text-sm text-stone-400">Thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Error Message */}
        {openAIError && (
          <div className="border-t border-red-800 bg-red-900/50 px-4 py-3">
            <div className="mx-auto max-w-2xl">
              <p className="text-sm text-red-300">{openAIError}</p>
            </div>
          </div>
        )}

        {/* Input Area */}
        <footer className="border-t border-stone-700 bg-stone-800 px-4 py-4">
          <div className="mx-auto max-w-2xl">
            <div className="flex items-end gap-3 rounded-xl bg-stone-700 p-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                rows={1}
                className="flex-1 resize-none bg-transparent px-2 py-2 text-sm text-stone-100 placeholder-stone-500 outline-none"
                style={{ maxHeight: "120px" }}
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={input.trim() === "" || isLoading}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-purple-500 to-lime-600 text-white transition-all hover:from-purple-600 hover:to-lime-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </div>
            <p className="mt-2 text-center text-xs text-stone-500">
              Press Enter to send, Shift + Enter for new line
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
