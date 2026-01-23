import { useState } from "react";
import type {
  ChatMessage,
  OpenAIMessage,
  UserPromptHistoryItem,
} from "../constants";

const createFormattedTimestamp = (): string => {
  return new Date().toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function useOpenAIService() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [apiError, setAPIError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userPromptHistory, setUserPromptHistory] = useState<
    UserPromptHistoryItem[]
  >([]);

  const sendMessage = async (userMessageText: string) => {
    setAPIError(null);
    setIsLoading(true);

    const currentTimestamp = createFormattedTimestamp();

    const userMessage: ChatMessage = {
      text: userMessageText,
      role: "user",
      timestamp: currentTimestamp,
      id: crypto.randomUUID(),
    };
    setChatMessages((prev) => [...prev, userMessage]);

    // Prepare messages for API
    const openAIMessages: OpenAIMessage[] = chatMessages.map((m) => ({
      role: m.role,
      content: m.text,
    }));
    openAIMessages.push({ role: "user", content: userMessageText });

    // Create an empty assistant message we'll fill as chunks arrive
    const assistantId = crypto.randomUUID();
    setChatMessages((prev) => [
      ...prev,
      {
        id: assistantId,
        role: "assistant",
        text: "",
        timestamp: currentTimestamp,
      },
    ]);

    try {
      const apiResponse = await fetch(
        import.meta.env.VITE_OPENAI_CHAT_COMPLETION_ENDPOINT,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: openAIMessages,
            stream: true, // <-- key change
          }),
        }
      );

      if (!apiResponse.ok || !apiResponse.body) {
        throw new Error(`API request failed with status ${apiResponse.status}`);
      }

      const reader = apiResponse.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        const chunk = decoder.decode(value || new Uint8Array(), {
          stream: true,
        });

        // SSE lines look like: "data: {...}\n\n"
        const lines = chunk.split("\n").filter(Boolean);
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.replace("data: ", "");

          if (data === "[DONE]") {
            done = true;
            break;
          }

          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content ?? "";
          if (!delta) continue;

          // Append streamed text to the last assistant message
          setChatMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantId ? { ...msg, text: msg.text + delta } : msg
            )
          );
        }
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unexpected error occurred.";
      setAPIError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChatHistory = () => {
    setChatMessages([]);
    setUserPromptHistory([]);
    setAPIError(null);
  };

  return {
    chatMessages,
    sendMessage,
    apiError,
    userPromptHistory,
    isLoading,
    clearChatHistory,
  };
}
