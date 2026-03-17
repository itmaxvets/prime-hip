import { useState, useRef, useCallback } from "react";
import { useCreateAnthropicConversation } from "@workspace/api-client-react";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  
  const createConversation = useCreateAnthropicConversation();

  const initChat = async () => {
    if (conversationId) return;
    try {
      const res = await createConversation.mutateAsync({
        data: { title: "New Chat Session" }
      });
      setConversationId(res.id);
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: "Hello! I'm the Prime Hip assistant. I can answer questions about our medical-grade canine THR implants, surgical techniques, or help you find a certified surgeon. How can I assist you today?"
        }
      ]);
    } catch (err) {
      console.error("Failed to initialize chat", err);
    }
  };

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next && !conversationId) {
        initChat();
      }
      return next;
    });
  }, [conversationId]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || !conversationId) return;

    const userMessage: Message = { id: Date.now().toString(), role: "user", content };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    const assistantMsgId = (Date.now() + 1).toString();
    setMessages((prev) => [...prev, { id: assistantMsgId, role: "assistant", content: "" }]);

    try {
      const res = await fetch(`/api/anthropic/conversations/${conversationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!res.ok) throw new Error("Network response was not ok");
      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const dataStr = line.replace("data: ", "").trim();
            if (!dataStr) continue;

            try {
              const data = JSON.parse(dataStr);
              if (data.done) {
                setIsTyping(false);
                break;
              }
              if (data.content) {
                assistantContent += data.content;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMsgId ? { ...m, content: assistantContent } : m
                  )
                );
              }
            } catch (e) {
              console.error("Error parsing SSE chunk", e);
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId ? { ...m, content: "I'm sorry, I encountered an error. Please try again." } : m
        )
      );
    } finally {
      setIsTyping(false);
    }
  };

  return {
    messages,
    isOpen,
    isTyping,
    toggleChat,
    sendMessage,
  };
}
