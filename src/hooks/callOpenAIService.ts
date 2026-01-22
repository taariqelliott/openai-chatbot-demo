import axios from "axios";
import { useState } from "react";

interface Message {
  text: string;
  sender: "user" | "bot";
}

const callOpenAIService = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const sendMessage = async (message: string) => {
    const newMessages: Message[] = [
      ...messages,
      { text: message, sender: "user" },
    ];
    setMessages(newMessages);

    try {
      const response = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-5-nano-2025-08-07",
          messages: [
            {
              role: "user",
              content: message,
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const responseMessage = response.data.choices[0].message.content;
      setMessages([...newMessages, { text: responseMessage, sender: "bot" }]);
    } catch (error) {
      console.error("Error fething the resposne from OpenAI", error);
    }
  };

  return { messages, sendMessage };
};

export default callOpenAIService;
