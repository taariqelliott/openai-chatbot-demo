import {
  Bot,
  Loader2,
  MessageSquare,
  PanelLeft,
  PanelLeftClose,
  Send,
  Trash2,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Markdown from "react-markdown";
import useOpenAIService from "./hooks/useOpenAIService";

export default function ChatPage() {
  const [messageInput, setMessageInput] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { chatMessages, sendMessage, apiError, isLoading, clearChatHistory } =
    useOpenAIService();
  const messagesContainerEndRef = useRef<HTMLDivElement>(null);
  const userMessageHistory = chatMessages.filter(
    (message) => message.role === "user"
  );

  const scrollToBottom = () => {
    messagesContainerEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (window.innerWidth >= 768) {
      setIsSidebarOpen(true);
    }

    const handleWindowResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarOpen((previousState) =>
          previousState ? false : previousState
        );
      }
    };

    window.addEventListener("resize", handleWindowResize);
    return () => window.removeEventListener("resize", handleWindowResize);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (messageInput.trim() === "" || isLoading) return;
    sendMessage(messageInput);
    setMessageInput("");
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-linear-to-br from-zinc-950 via-zinc-900 to-lime-950">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        id="sidebar"
        className={`fixed md:static inset-y-0 left-0 z-50 flex flex-col border-r border-zinc-700 bg-linear-to-b from-zinc-900 to-zinc-800 transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-0 md:w-0"
        } overflow-hidden`}
      >
        <div className="flex h-14 items-center justify-between border-b border-zinc-700 px-4">
          <h2 className="text-sm font-medium text-zinc-300">Prompt History</h2>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close sidebar"
            aria-controls="sidebar"
            className="rounded p-1 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-zinc-200"
          >
            <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2">
          {userMessageHistory.length === 0 ? (
            <p className="px-2 py-4 text-center text-xs text-zinc-500">
              No prompts yet
            </p>
          ) : (
            <ul className="space-y-1">
              {userMessageHistory.map((userMessage) => (
                <li key={userMessage.id}>
                  <div className="w-full flex items-start gap-2 rounded-lg px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-700 cursor-pointer text-left">
                    <MessageSquare
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span className="line-clamp-2">{userMessage.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </aside>

      <div id="chat-area" className="flex flex-1 flex-col overflow-hidden">
        <header
          id="header"
          className="flex h-14 items-center justify-between border-b border-zinc-700 bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-3 md:px-4"
        >
          <div className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open sidebar"
              aria-expanded={isSidebarOpen}
              aria-controls="sidebar"
              className="rounded p-1.5 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-zinc-200 md:hidden"
            >
              <PanelLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            {!isSidebarOpen && (
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open sidebar"
                aria-expanded={isSidebarOpen}
                aria-controls="sidebar"
                className="hidden md:flex rounded p-1.5 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-zinc-200"
              >
                <PanelLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
            <div className="flex items-center gap-2">
              <div
                className="flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-lg bg-linear-to-br from-lime-500 to-cyan-500"
                aria-hidden="true"
              >
                <Bot className="h-4 w-4 md:h-5 md:w-5 text-white" />
              </div>
              <h1 className="text-base md:text-lg font-semibold text-zinc-100">
                <span className="hidden sm:inline">OpenAI Chatbot Demo</span>
                <span className="sm:hidden">Chatbot</span>
              </h1>
            </div>
          </div>
          {chatMessages.length > 0 && (
            <button
              type="button"
              onClick={clearChatHistory}
              aria-label="Clear chat history"
              className="flex items-center gap-1 md:gap-1.5 rounded-lg px-2 py-1.5 md:px-3 text-xs md:text-sm text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-zinc-200"
            >
              <Trash2
                className="h-3.5 w-3.5 md:h-4 md:w-4"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}
        </header>

        <main
          id="messages"
          className={`flex-1 min-h-0 overflow-y-auto px-3 py-4 md:px-4 md:py-6 ${
            chatMessages.length === 0 ? "flex" : ""
          }`}
        >
          <div
            className={`mx-auto w-full max-w-2xl ${
              chatMessages.length === 0
                ? "flex flex-col items-center justify-center"
                : "space-y-3 md:space-y-4"
            }`}
          >
            {chatMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center px-4">
                <div
                  className="mb-3 md:mb-4 flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-2xl bg-lime-500/10 ring-1 ring-lime-500/20"
                  aria-hidden="true"
                >
                  <Bot className="h-6 w-6 md:h-8 md:w-8 text-lime-400" />
                </div>
                <h2 className="mb-2 text-lg md:text-xl font-medium text-zinc-200">
                  How can I help you today?
                </h2>
                <p className="max-w-sm text-xs md:text-sm text-zinc-500">
                  Type a message below to start a conversation with the AI
                  assistant.
                </p>
              </div>
            ) : (
              chatMessages.map((message) => (
                <article
                  key={message.id}
                  className={`flex gap-2 md:gap-3 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div
                      className="flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-lime-500 to-cyan-500 shadow-sm"
                      aria-hidden="true"
                    >
                      <Bot className="h-3.5 w-3.5 md:h-4 md:w-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] md:max-w-[80%] rounded-2xl px-3 py-2 md:px-4 md:py-3 ${
                      message.role === "user"
                        ? "bg-linear-to-br from-cyan-400 to-cyan-600 text-zinc-900"
                        : "bg-linear-to-br from-zinc-800 to-zinc-900 text-zinc-100"
                    }`}
                  >
                    <div className="whitespace-pre-wrap text-xs md:text-sm leading-relaxed">
                      <Markdown>{message.text}</Markdown>
                    </div>
                    <time
                      dateTime={message.timestamp}
                      className={`mt-1 text-[10px] md:text-[11px] block ${
                        message.role === "user"
                          ? "text-zinc-700"
                          : "text-zinc-500"
                      }`}
                    >
                      {message.timestamp}
                    </time>
                  </div>
                  {message.role === "user" && (
                    <div
                      className="flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-700 shadow-sm"
                      aria-hidden="true"
                    >
                      <User className="h-3.5 w-3.5 md:h-4 md:w-4 text-cyan-400" />
                    </div>
                  )}
                </article>
              ))
            )}

            {isLoading && (
              <div className="flex gap-2 md:gap-3" aria-live="polite">
                <div
                  className="flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-lime-500 to-cyan-500 shadow-sm"
                  aria-hidden="true"
                >
                  <Bot className="h-3.5 w-3.5 md:h-4 md:w-4 text-white" />
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-zinc-800 px-3 py-2 md:px-4 md:py-3 ring-1 ring-zinc-700">
                  <Loader2
                    className="h-3.5 w-3.5 md:h-4 md:w-4 animate-spin text-cyan-500"
                    aria-hidden="true"
                  />
                  <span className="text-xs md:text-sm text-zinc-400">
                    Thinking...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesContainerEndRef} />
          </div>
        </main>

        {apiError && (
          <div
            id="error-message"
            role="alert"
            className="border-t border-red-800 bg-red-900/50 px-3 md:px-4 py-2 md:py-3"
          >
            <div className="mx-auto max-w-2xl">
              <p className="text-xs md:text-sm text-red-300">{apiError}</p>
            </div>
          </div>
        )}

        <footer
          id="input-area"
          className="border-t border-zinc-700 bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-3 md:px-4 py-3 md:py-4"
        >
          <div className="mx-auto w-full max-w-2xl">
            <div>
              <div className="flex items-end gap-2 md:gap-3 rounded-xl bg-zinc-700 p-1.5 md:p-2">
                <label htmlFor="message-input" className="sr-only">
                  Type your message
                </label>
                <textarea
                  id="message-input"
                  value={messageInput}
                  onChange={(event) => setMessageInput(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="How can I help you today?"
                  rows={1}
                  className="flex-1 resize-none bg-transparent px-2 py-1.5 md:py-2 text-xs md:text-sm text-zinc-100 placeholder-zinc-500 outline-none"
                  style={{ maxHeight: "120px" }}
                />
                <button
                  type="button"
                  onClick={() => setMessageInput("")}
                  disabled={messageInput.trim() === "" || isLoading}
                  aria-label="Clear input"
                  className="flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-600 hover:text-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <X className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleSendMessage}
                  disabled={messageInput.trim() === "" || isLoading}
                  aria-label={isLoading ? "Sending message" : "Send message"}
                  className="flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-lime-500 to-cyan-500 text-white transition-all hover:from-lime-500 hover:to-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2
                      className="h-4 w-4 md:h-5 md:w-5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Send
                      className="h-4 w-4 md:h-5 md:w-5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
              <p
                id="input-help"
                className="mt-1.5 md:mt-2 text-center text-[10px] md:text-xs text-zinc-500"
              >
                Press Enter to send, Shift + Enter for new line
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
