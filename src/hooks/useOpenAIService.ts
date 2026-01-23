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

    setUserPromptHistory((previousHistory) => [
      ...previousHistory,
      {
        prompt: userMessageText,
        timestamp: currentTimestamp,
      },
    ]);

    const userMessage: ChatMessage = {
      text: userMessageText,
      role: "user",
      timestamp: currentTimestamp,
      id: crypto.randomUUID(),
    };

    setChatMessages((previousMessages) => [...previousMessages, userMessage]);

    try {
      const openAIMessages: OpenAIMessage[] = chatMessages.map(
        (chatMessage) => ({
          role: chatMessage.role,
          content: chatMessage.text,
        })
      );

      openAIMessages.push({
        role: "user",
        content: userMessageText,
      });

      const apiResponse = await fetch(
        `${import.meta.env.VITE_OPENAI_CHAT_COMPLETION_ENDPOINT}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: openAIMessages,
          }),
        }
      );

      if (!apiResponse.ok) {
        throw new Error(`API request failed with status ${apiResponse.status}`);
      }

      const responseData = await apiResponse.json();

      const assistantResponseText =
        responseData?.choices?.[0]?.message?.content ?? "(No content returned)";

      const assistantMessage: ChatMessage = {
        text: assistantResponseText,
        role: "assistant",
        timestamp: currentTimestamp,
        id: crypto.randomUUID(),
      };

      setChatMessages((previousMessages) => [
        ...previousMessages,
        assistantMessage,
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unexpected error occurred.";
      setAPIError(errorMessage);
      console.error("OpenAI API request failed:", error);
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
