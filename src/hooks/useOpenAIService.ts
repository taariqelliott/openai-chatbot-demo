"use client";

import { useState } from "react";

interface Message {
  text: string;
  sender: "user" | "bot";
  timestamp: string;
  index: string;
}

interface PromptHistoryItem {
  prompt: string;
  timestamp: string;
}

export default function useOpenAIService() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [openAIError, setOpenAIError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [promptHistory, setPromptHistory] = useState<PromptHistoryItem[]>([]);

  const sendMessage = async (message: string) => {
    setOpenAIError(null);
    setIsLoading(true);

    setPromptHistory((prev) => [
      ...prev,
      {
        prompt: message,
        timestamp: new Date().toLocaleString(undefined, {
          year: "numeric",
          month: "short",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    setMessages((prev) => [
      ...prev,
      {
        text: message,
        sender: "user",
        timestamp: new Date().toLocaleString(undefined, {
          year: "numeric",
          month: "short",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
        index: crypto.randomUUID(),
      },
    ]);

    try {
      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: message }],
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      const responseMessage =
        data?.choices?.[0]?.message?.content ?? "(No content returned)";

      setMessages((prev) => [
        ...prev,
        {
          text: responseMessage,
          sender: "bot",
          timestamp: new Date().toLocaleString(undefined, {
            year: "numeric",
            month: "short",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          }),
          index: crypto.randomUUID(),
        },
      ]);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unexpected error occurred.";
      setOpenAIError(errorMessage);
      console.error("OpenAI request failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setPromptHistory([]);
    setOpenAIError(null);
  };

  return {
    messages,
    sendMessage,
    openAIError,
    promptHistory,
    isLoading,
    clearChat,
  };
}
