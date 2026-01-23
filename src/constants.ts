export interface ChatMessage {
  text: string;
  role: "user" | "assistant";
  timestamp: string;
  id: string;
}

export interface UserPromptHistoryItem {
  prompt: string;
  timestamp: string;
}

export interface OpenAIMessage {
  role: "user" | "assistant";
  content: string;
}
