import { renderInlineMarkup } from "@/app/utils/renderInlineMarkup";
import { CHAT_ROLES, Message } from "@/app/types/chat";

type ChatMessagesProps = {
  messages: Message[];
  loading: boolean;
  isVoiceLoading: boolean;
};

export function ChatMessages({ messages, loading, isVoiceLoading }: ChatMessagesProps) {
  return (
    <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-4 sm:py-6 md:px-7">
      {messages.length === 0 && (
        <div className="mx-auto mt-10 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-white/90 sm:text-3xl">
            Hi there. Ready to level up your English?
          </h2>
          <p className="mt-3 text-sm text-white/55">
            Ask anything, start a dialogue, or send a short paragraph for correction.
          </p>
        </div>
      )}

      <div className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === CHAT_ROLES.user ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-[15px] leading-relaxed shadow-lg ${
                m.role === CHAT_ROLES.user
                  ? "bg-[#2c72ff] text-white shadow-blue-900/30"
                  : "border border-white/10 bg-white/5 text-white/90 backdrop-blur"
              }`}
            >
              {m.role === CHAT_ROLES.assistant ? renderInlineMarkup(m.content) : m.content}
            </div>
          </div>
        ))}
      </div>

      {loading && (
        <div className="mx-auto mt-5 flex max-w-3xl items-center gap-3 text-sm text-white/60">
          <div className="typing-dots" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <p className="italic">Assistant is typing...</p>
        </div>
      )}
      {!loading && isVoiceLoading && (
        <p className="mx-auto mt-2 max-w-3xl text-sm italic text-white/45">
          Answer audio is loading...
        </p>
      )}
    </div>
  );
}
