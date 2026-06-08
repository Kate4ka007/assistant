"use client";

import { useEffect, useRef, useState } from "react";
import { useSpeechifyTTS } from "@/app/hooks/useSpeechifyTTS";
import { CHAT_ROLES, Message } from "@/app/types/chat";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isVoiceLoading, setIsVoiceLoading] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);

  const { speak, replayLast, stop } = useSpeechifyTTS();
  const lastAssistantMessageRef = useRef<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem("chat-audio-enabled");
    if (saved === "false") {
      setIsAudioEnabled(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("chat-audio-enabled", String(isAudioEnabled));
  }, [isAudioEnabled]);

  useEffect(() => {
    const lastMsg = messages[messages.length - 1];
    if (
      isAudioEnabled &&
      lastMsg?.role === CHAT_ROLES.assistant &&
      lastMsg.content !== lastAssistantMessageRef.current
    ) {
      setIsVoiceLoading(true);
      lastAssistantMessageRef.current = lastMsg.content;
      speak(lastMsg.content).finally(() => {
        setIsVoiceLoading(false);
      });
    }
  }, [isAudioEnabled, messages, speak]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0px";
    const nextHeight = Math.min(el.scrollHeight, 180);
    el.style.height = `${nextHeight}px`;
  }, [input]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { role: CHAT_ROLES.user, content: input }];
    setMessages(newMessages);
    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "0px";
    }

    setLoading(true);
    stop();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();
      const replyText = data.reply?.content || data.reply || "No response.";
      setMessages([...newMessages, { role: CHAT_ROLES.assistant, content: replyText }]);
    } catch {
      setMessages([
        ...newMessages,
        { role: CHAT_ROLES.assistant, content: "Sorry, something went wrong. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleAudio = () => {
    if (isAudioEnabled) {
      stop();
      setIsVoiceLoading(false);
    }
    setIsAudioEnabled((prev) => !prev);
  };

  const replayAssistantAudio = () => {
    if (!isAudioEnabled) return;
    replayLast();
  };

  return {
    messages,
    input,
    loading,
    isVoiceLoading,
    isAudioEnabled,
    textareaRef,
    setInput,
    sendMessage,
    replayLast: replayAssistantAudio,
    toggleAudio,
  };
}
