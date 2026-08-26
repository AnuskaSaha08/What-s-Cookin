"use client";

import { useState, useEffect } from "react";

export default function VoiceInputButton({ isListening, onClick }) {
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
    }
  }, []);

  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center gap-2 px-4 py-2 border-2 border-dark rounded-full text-xs font-bold transition-all ${
        isListening
          ? "bg-red-500 text-white btn-shadow-sm pulse-ring"
          : "bg-brand-yellow text-dark hover:bg-yellow-400 btn-shadow-sm"
      }`}
      id="voice-chef-btn"
      title={isSupported ? "Speak to AI Voice Chef" : "AI Voice Chef (Text Query Mode)"}
    >
      <span className="text-base">{isListening ? "🎙️" : "🗣️"}</span>
      <span>{isListening ? "Listening…" : "Voice Chef"}</span>
    </button>
  );
}
