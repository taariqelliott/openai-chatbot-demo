import {
  Bot,
  Brain,
  Copy,
  Loader2,
  MessageSquare,
  Moon,
  PanelLeft,
  PanelLeftClose,
  Send,
  Sun,
  Trash2,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Markdown from "react-markdown";
import useOpenAIService from "./hooks/useOpenAIService";
import { themes } from "./theme";

export default function ChatPage() {
  const [messageInput, setMessageInput] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [copiedText, setCopiedText] = useState("");
  const [isCopiedModalActive, setIsCopiedModalActive] = useState(false);

  const { chatMessages, sendMessage, apiError, isLoading, clearChatHistory } =
    useOpenAIService();
  const messagesContainerEndRef = useRef<HTMLDivElement>(null);
  const userMessageHistory = chatMessages.filter(
    (message) => message.role === "user"
  );
  const theme = isDarkMode ? themes.dark : themes.light;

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
    <div className={`flex h-screen overflow-hidden ${theme.appBg}`}>
      {isSidebarOpen && (
        <div
          className={`fixed  z-40 ${theme.overlay} md:hidden`}
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        id="sidebar"
        className={`fixed md:static inset-y-0 left-0 z-50 flex flex-col border-r ${
          theme.panelBorder
        } ${theme.panelBg} transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-0 md:w-0"
        } overflow-hidden`}
      >
        <div
          className={`flex h-14 items-center justify-between border-b ${theme.panelBorder} px-4`}
        >
          <h2
            className={`text-sm font-medium font-geist ${theme.headerText} ${
              !isSidebarOpen
                ? "opacity-0 transition-all duration-100 scale-0"
                : "transition-all duration-300 opacity-100"
            }`}
          >
            Prompt History
          </h2>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close sidebar"
            aria-controls="sidebar"
            className={`rounded p-1 transition-colors ${theme.hoverBg} ${theme.buttonText}`}
          >
            <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2">
          {userMessageHistory.length === 0 ? (
            <p className={`px-2 py-4 text-center text-xs ${theme.subText}`}>
              No prompts yet
            </p>
          ) : (
            <ul className="space-y-1">
              {userMessageHistory.map((userMessage) => (
                <li key={userMessage.id}>
                  <div
                    onClick={() => {
                      navigator.clipboard.writeText(userMessage.text);
                      setCopiedText(userMessage.text);
                      setIsCopiedModalActive(true);
                      setTimeout(() => {
                        setIsCopiedModalActive((prev) => !prev);
                      }, 1000);
                    }}
                    className={`w-full cursor-copy active:opacity-95 active:scale-95  flex items-start gap-2 duration-75 rounded-lg px-3 py-2 text-sm transition-all text-left ${theme.headerText} ${theme.hoverBg}`}
                  >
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
        {chatMessages.length > 0 && (
          <div
            className={`border-t ${theme.panelBorder} px-2 py-2 md:px-3 md:py-3`}
          >
            <button
              type="button"
              onClick={clearChatHistory}
              aria-label="Clear chat history"
              className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs md:text-sm transition-colors ${theme.hoverBg} ${theme.buttonText}`}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        )}
      </aside>

      <div id="chat-area" className="flex flex-1 flex-col overflow-hidden">
        <header
          id="header"
          className={`flex h-14 items-center justify-between border-b ${theme.panelBorder} ${theme.headerBg} px-3 md:px-4`}
        >
          <div className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open sidebar"
              aria-expanded={isSidebarOpen}
              aria-controls="sidebar"
              className={`rounded p-1.5 transition-colors md:hidden ${theme.hoverBg} ${theme.buttonText}`}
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
                className={`hidden md:flex rounded p-1.5 transition-colors ${theme.hoverBg} ${theme.buttonText}`}
              >
                <PanelLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
            <div className="flex items-center gap-2">
              <div
                className="flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-lg bg-linear-to-br from-fuchsia-500 to-cyan-500"
                aria-hidden="true"
              >
                <Bot className="h-4 w-4 md:h-5 md:w-5 text-white" />
              </div>
              <h1
                className={`text-base md:text-lg font-semibold ${theme.headerText}`}
              >
                <span className="hidden sm:inline font-medium font-geist">
                  CognizantGPT
                </span>
                <span className="sm:hidden font-medium font-geist">
                  CognizantGPT
                </span>
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-1.5 md:gap-2">
            <button
              type="button"
              onClick={() => setIsDarkMode((prev) => !prev)}
              aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              className={`flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-lg transition-colors ${theme.hoverBg} ${theme.buttonText}`}
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <main
          id="messages"
          className={`flex-1 min-h-0 overflow-y-auto px-3 py-4 md:px-4 md:py-6 ${
            chatMessages.length === 0 ? "flex" : ""
          }`}
        >
          <div
            className={`mx-auto w-full max-w-3xl ${
              chatMessages.length === 0
                ? "flex flex-col items-center justify-center"
                : "space-y-3 md:space-y-4"
            }`}
          >
            {chatMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center px-4">
                <div
                  className="mb-3 md:mb-4 flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-2xl bg-fuchsia-500/10 ring-1 ring-fuchsia-500/20"
                  aria-hidden="true"
                >
                  <Bot className="h-6 w-6 md:h-8 md:w-8 text-fuchsia-400" />
                </div>
                <h2
                  className={`mb-2 text-lg md:text-xl font-medium ${theme.headerText}`}
                >
                  How can I help you today?
                </h2>
                <p className={`max-w-sm text-xs md:text-sm ${theme.subText}`}>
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
                      className="flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-fuchsia-500 to-cyan-500 shadow-sm"
                      aria-hidden="true"
                    >
                      <Bot className="h-3.5 w-3.5 md:h-4 md:w-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] md:max-w-[80%] min-w-48 rounded-2xl px-3 py-2 md:px-4 md:py-3 ${
                      message.role === "user"
                        ? theme.userBubble
                        : theme.assistantBubble
                    }`}
                  >
                    <div className="whitespace-pre-wrap text-xs md:text-sm leading-relaxed font-brawl">
                      {message.role === "assistant" &&
                        message.text.length === 0 &&
                        isLoading && (
                          <span className="inline-flex items-center gap-2">
                            <Brain
                              className="h-4 w-4 md:h-5 md:w-5 animate-pulse text-cyan-500"
                              aria-hidden="true"
                            />
                            <span className={theme.subText}>Thinking...</span>
                          </span>
                        )}
                      <Markdown>{message.text}</Markdown>
                    </div>
                    <div className="flex items-center justify-between">
                      <time
                        dateTime={message.timestamp}
                        className={`mt-1 text-[10px] md:text-[11px] block ${
                          message.role === "user"
                            ? theme.userTime
                            : theme.assistantTime
                        }`}
                      >
                        {message.timestamp}
                      </time>
                      <div
                        className={`mt-1 text-[10px] md:text-[11px] cursor-pointer block transition-all duration-50 active:scale-90 ${
                          message.role === "user"
                            ? theme.userTime
                            : theme.assistantTime
                        }`}
                        onClick={() => {
                          navigator.clipboard.writeText(message.text);
                          setCopiedText(message.text);
                          setIsCopiedModalActive(true);
                          setTimeout(() => {
                            setIsCopiedModalActive((prev) => !prev);
                          }, 1000);
                        }}
                      >
                        <Copy size={15} />
                      </div>
                    </div>
                  </div>
                  {message.role === "user" && (
                    <div
                      className={`flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-lg shadow-sm ${theme.inputBg}`}
                      aria-hidden="true"
                    >
                      <User className="h-3.5 w-3.5 md:h-4 md:w-4 text-cyan-400" />
                    </div>
                  )}
                </article>
              ))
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

        {isCopiedModalActive && (
          <div
            className={`fixed right-4 bottom-32 z-50 rounded-full border px-3 py-1.5 text-xs md:text-sm shadow-lg ${theme.modal}`}
            role="status"
            aria-live="polite"
          >
            Copied!
          </div>
        )}

        <footer
          id="input-area"
          className={`border-t ${theme.panelBorder} ${theme.headerBg} px-3 md:px-4 py-3 md:py-4`}
        >
          <div className="mx-auto w-full max-w-2xl">
            <div>
              <div
                className={`flex items-end gap-2 md:gap-3 rounded-xl p-1.5 md:p-2 ${theme.inputBg}`}
              >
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
                  className={`flex-1 resize-none bg-transparent px-2 py-2 text-sm md:text-base lg:text-base outline-none max-h-[120px] ${theme.inputText}`}
                />
                <button
                  type="button"
                  onClick={() => setMessageInput("")}
                  disabled={messageInput.trim() === "" || isLoading}
                  aria-label="Clear input"
                  className={`flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${theme.hoverBg} ${theme.buttonText}`}
                >
                  <X className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleSendMessage}
                  disabled={messageInput.trim() === "" || isLoading}
                  aria-label={isLoading ? "Sending message" : "Send message"}
                  className="flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-fuchsia-500 to-cyan-500 text-white transition-all hover:from-fuchsia-500 hover:to-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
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
                className={`mt-1.5 md:mt-2 text-center text-[10px] md:text-xs ${theme.subText}`}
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
