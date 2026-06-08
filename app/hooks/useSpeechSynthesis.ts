"use client";

import { useRef, useEffect, useCallback } from "react";

/**
 * Хук для воспроизведения текста голосом
 */
export function useSpeechSynthesis() {
  const lastTextRef = useRef<string | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  // Загружаем голоса, когда они становятся доступны
  useEffect(() => {
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      voicesRef.current = synth.getVoices();
    };
    loadVoices();
    synth.onvoiceschanged = loadVoices;
  }, []);

  const speak = useCallback((text: string) => {
    if (!text || typeof window === "undefined") return;

    const synth = window.speechSynthesis;
    if (synth.speaking) synth.cancel();

    const utter = new SpeechSynthesisUtterance(text);

    const voices = voicesRef.current;
    const englishVoice =
      voices.find((v) => v.lang.startsWith("en")) ||
      voices.find((v) => v.lang.includes("US")) ||
      voices[0];

    if (englishVoice) utter.voice = englishVoice;
    utter.lang = "en-US";
    utter.rate = 1;
    utter.pitch = 1;

    synth.speak(utter);
    lastTextRef.current = text;
  }, []);

  const stop = useCallback(() => {
    if (typeof window === "undefined") return;
    window.speechSynthesis.cancel();
  }, []);

  return { speak, stop };
}
