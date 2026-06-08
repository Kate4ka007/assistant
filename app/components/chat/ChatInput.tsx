import { RefObject } from "react";

type ChatInputProps = {
  input: string;
  loading: boolean;
  isAudioEnabled: boolean;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  onInputChange: (value: string) => void;
  onSend: () => void;
  onReplay: () => void;
};

export function ChatInput({
  input,
  loading,
  isAudioEnabled,
  textareaRef,
  onInputChange,
  onSend,
  onReplay,
}: ChatInputProps) {
  return (
    <div className="border-t border-white/10 p-3 sm:p-4 md:p-5">
      <div className="mx-auto w-full max-w-3xl rounded-[26px] border border-white/15 bg-black/40 p-2 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:rounded-3xl">
        <div className="flex flex-col gap-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
            placeholder="Message English Assistant..."
            rows={1}
            className="chat-textarea max-h-[220px] min-h-[48px] w-full resize-none overflow-y-auto bg-transparent px-4 py-3.5 text-[16px] leading-6 text-white outline-none placeholder:text-white/40 sm:min-h-[48px] sm:text-[15px]"
          />

          <div className="flex items-center justify-between px-1 pb-1 sm:hidden">
            <button
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              onClick={onReplay}
              type="button"
              aria-label="Replay"
              disabled={!isAudioEnabled}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 3-6.7" />
                <path d="M3 3v6h6" />
              </svg>
            </button>
            <button
              onClick={onSend}
              disabled={loading}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              aria-label="Send"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
            </button>
          </div>

          <div className="hidden items-center justify-end gap-2 px-1 pb-1 sm:flex">
            <button
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3 text-sm text-white/80 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              onClick={onReplay}
              type="button"
              disabled={!isAudioEnabled}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 3-6.7" />
                <path d="M3 3v6h6" />
              </svg>
              Replay
            </button>
            <button
              onClick={onSend}
              disabled={loading}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-white px-4 text-sm font-medium text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
