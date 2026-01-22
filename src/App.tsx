import { useState, type KeyboardEvent } from "react";
import Markdown from "react-markdown";
import callOpenAIService from "./hooks/callOpenAIService";
import useChatScroll from "./hooks/useChatScroll";

export default function App() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = callOpenAIService();
  const ref = useChatScroll(messages);

  const handleSend = () => {
    if (input.trim() === "") return;
    sendMessage(input);
    setInput("");
  };

  return (
    <div className="flex flex-col gap-3 max-w-sm p-4">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(event: KeyboardEvent) => {
          if (event.key === "Enter") {
            handleSend();
          }
        }}
        placeholder="Type something..."
        className="rounded-lg border border-stone-600 bg-stone-900 px-4 py-2 text-stone-100 placeholder-stone-500 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
      />
      <button
        type="button"
        onClick={handleSend}
        className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-stone-900 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-stone-900"
      >
        Send
      </button>

      <div ref={ref} className="flex w-full flex-col gap-2 max-h-[90%]">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`max-w-[80%] rounded-lg px-4 py-2 ${
              msg.sender === "user"
                ? "bg-sky-300 text-stone-900 self-end"
                : "bg-pink-300 text-stone-900 self-start"
            }`}
          >
            <Markdown>{msg.text}</Markdown>
          </div>
        ))}
      </div>
    </div>
  );
}
