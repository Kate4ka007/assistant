"use client";

import { useRef, useCallback } from "react";
import { SpeechifyClient, SpeechifyError } from "@speechify/api";

export function useSpeechifyTTS() {
  const controllerRef = useRef<AbortController | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastAudioBlobRef = useRef<Blob | null>(null); // для повтора

  function base64ToArrayBuffer(base64: string): ArrayBuffer {
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return bytes.buffer;
  }

  const speak = useCallback(async (text: string) => {
    if (!text || typeof window === "undefined") return;

    if (controllerRef.current) controllerRef.current.abort();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    const token = process.env.NEXT_PUBLIC_SPEECHIFY_TOKEN;
    if (!token) return console.error("Missing NEXT_PUBLIC_SPEECHIFY_TOKEN");

    const client = new SpeechifyClient({ token });
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const response = await client.tts.audio.speech(
        { input: text, voiceId: "lisa" },
        { abortSignal: controller.signal }
      );

      if (!response.audioData) return console.error("Empty audioData from Speechify");

      const buffer = base64ToArrayBuffer(response.audioData);
      const blob = new Blob([buffer], { type: `audio/${response.audioFormat}` });
      lastAudioBlobRef.current = blob; // сохраняем для повтора

      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audioRef.current = audio;
      await audio.play();
    } catch (err) {
      if (err instanceof SpeechifyError) {
        console.error("Speechify API error:", err);
      } else {
        console.error("Unexpected TTS error:", err);
      }
    }
  }, []);

  const replayLast = useCallback(async () => {
    if (!lastAudioBlobRef.current) return;
    if (audioRef.current) audioRef.current.pause();

    const url = URL.createObjectURL(lastAudioBlobRef.current);
    const audio = new Audio(url);
    audioRef.current = audio;
    await audio.play();
  }, []);

  const stop = useCallback(() => {
    if (controllerRef.current) controllerRef.current.abort();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  return { speak, stop, replayLast };
}
