type AudioToggleProps = {
  enabled: boolean;
  onToggle: () => void;
};

export function AudioToggle({ enabled, onToggle }: AudioToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      className="fixed cursor-pointer right-3 top-3 z-50 inline-flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-black/55 px-3 text-sm text-white/90 backdrop-blur transition hover:bg-black/70 sm:right-5 sm:top-5"
    >
      <span aria-hidden>
        {enabled ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 5L6 9H3v6h3l5 4V5Z" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 6a9 9 0 0 1 0 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 5L6 9H3v6h3l5 4V5Z" />
            <path d="M22 9l-6 6" />
            <path d="M16 9l6 6" />
          </svg>
        )}
      </span>
      <span className="hidden sm:inline">{enabled ? "Audio on" : "Audio off"}</span>
    </button>
  );
}
