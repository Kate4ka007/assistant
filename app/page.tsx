"use client";

import { ChatHeader } from "@/app/components/chat/ChatHeader";
import { ChatInput } from "@/app/components/chat/ChatInput";
import { ChatMessages } from "@/app/components/chat/ChatMessages";
import { AudioToggle } from "@/app/components/chat/AudioToggle";
import { useChat } from "@/app/hooks/useChat";

export default function ChatPage() {
  const {
    messages,
    input,
    loading,
    isVoiceLoading,
    isAudioEnabled,
    textareaRef,
    setInput,
    sendMessage,
    replayLast,
    toggleAudio,
  } = useChat();

  return (
    <main className="min-h-screen bg-[#0b0d11] p-2 text-white sm:p-4 md:p-8">
      <AudioToggle enabled={isAudioEnabled} onToggle={toggleAudio} />
      <div className="mx-auto flex h-[calc(100vh-16px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(120%_100%_at_50%_0%,#1a2030_0%,#0b0d11_60%)] shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:h-[calc(100vh-64px)] sm:rounded-[28px]">
        <ChatHeader />
        <ChatMessages
          messages={messages}
          loading={loading}
          isVoiceLoading={isVoiceLoading}
        />
        <ChatInput
          input={input}
          loading={loading}
          isAudioEnabled={isAudioEnabled}
          textareaRef={textareaRef}
          onInputChange={setInput}
          onSend={sendMessage}
          onReplay={replayLast}
        />
      </div>
    </main>
  );
}
