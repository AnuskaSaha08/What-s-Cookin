"use client";

import { useState, useEffect, useRef } from "react";

/**
 * Extracts minutes duration from step text using Regex.
 * e.g. "simmer for 10 minutes" -> 600, "cook for 2-3 mins" -> 180
 */
function extractTimerDuration(text = "") {
  const match = text.match(/(\d+)(?:\s*-\s*\d+)?\s*(?:minutes?|mins?|minute)/i);
  if (match && match[1]) {
    const mins = parseInt(match[1], 10);
    return mins > 0 ? mins * 60 : null;
  }
  return null;
}

/**
 * Audio chime synthesizer using Web Audio API (no external asset files needed)
 */
function playChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    // Play two pleasant synth tones
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(587.33, now); // D5
    osc2.frequency.setValueAtTime(880, now + 0.15); // A5

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now + 0.15);
    osc1.stop(now + 0.8);
    osc2.stop(now + 0.8);
  } catch (err) {
    console.warn("Audio chime error:", err);
  }
}

export default function CookingAssistant({
  isOpen,
  onClose,
  recipeName = "Recipe",
  steps = [],
  ingredients = [],
}) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [completedSteps, setCompletedSteps] = useState({});
  const [timerSeconds, setTimerSeconds] = useState(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const timerRef = useRef(null);

  const currentStepText = steps[currentStepIdx] || "";
  const totalSteps = steps.length;
  const progressPct = Math.round(((currentStepIdx + 1) / (totalSteps || 1)) * 100);

  // Auto-extract timer when step changes
  useEffect(() => {
    const duration = extractTimerDuration(currentStepText);
    setTimerSeconds(duration);
    setIsTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    stopSpeech();
  }, [currentStepIdx, currentStepText]);

  // Countdown timer effect
  useEffect(() => {
    if (isTimerRunning && timerSeconds !== null && timerSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsTimerRunning(false);
            playChime();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, timerSeconds]);

  // Web Speech API Text-to-Speech
  const speakStep = () => {
    if (!("speechSynthesis" in window)) return;

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(currentStepText);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const stopSpeech = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  if (!isOpen) return null;

  const handleNext = () => {
    setCompletedSteps((prev) => ({ ...prev, [currentStepIdx]: true }));
    if (currentStepIdx < totalSteps - 1) {
      setCurrentStepIdx(currentStepIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx(currentStepIdx - 1);
    }
  };

  const formatTimer = (totalSec) => {
    if (totalSec === null) return "No Timer";
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0F0F0F] text-cream flex flex-col justify-between p-6 overflow-y-auto animate-fadeIn">
      {/* Top Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-orange border-2 border-cream rounded-xl flex items-center justify-center text-xl text-white font-black">
              👨‍🍳
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-cream line-clamp-1">{recipeName}</h2>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                Cooking Assistant Mode &middot; Step {currentStepIdx + 1} of {totalSteps}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              stopSpeech();
              onClose();
            }}
            className="px-4 py-2 bg-cream text-dark border-2 border-cream rounded-xl text-xs font-bold hover:bg-brand-orange hover:text-white transition-all"
            id="exit-cooking-mode-btn"
          >
            Exit Assistant ✕
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
          <div
            className="h-full bg-brand-orange transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Center Step Content Area */}
      <div className="my-8 max-w-3xl mx-auto w-full space-y-8 text-center">
        {/* Step Badge */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-yellow text-dark border-2 border-dark rounded-full text-xs font-extrabold btn-shadow-sm">
          Step {currentStepIdx + 1}
          {completedSteps[currentStepIdx] && " ✓ Completed"}
        </span>

        {/* Step Text */}
        <p className="text-2xl md:text-4xl font-serif font-bold leading-relaxed text-cream px-4">
          "{currentStepText}"
        </p>

        {/* Tools: Timer & Text-to-Speech */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          {/* TTS Button */}
          <button
            onClick={speakStep}
            className={`px-5 py-3 rounded-xl border-2 border-cream text-xs font-bold transition-all flex items-center gap-2 ${
              isSpeaking
                ? "bg-brand-orange text-white animate-pulse"
                : "bg-gray-800 text-cream hover:bg-gray-700"
            }`}
            id="tts-btn"
          >
            <span>{isSpeaking ? "🔊 Reading Aloud…" : "🗣️ Read Step Aloud"}</span>
          </button>

          {/* Countdown Timer Widget */}
          {timerSeconds !== null && (
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gray-900 border-2 border-brand-orange rounded-xl text-xs font-bold">
              <span className="text-brand-yellow font-extrabold text-base">
                ⏱️ {formatTimer(timerSeconds)}
              </span>

              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`px-3 py-1 rounded-lg border text-xs font-bold transition-all ${
                  isTimerRunning
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-brand-green text-dark border-brand-green"
                }`}
              >
                {isTimerRunning ? "Pause" : "Start Timer"}
              </button>

              <button
                onClick={() => {
                  const duration = extractTimerDuration(currentStepText);
                  setTimerSeconds(duration);
                  setIsTimerRunning(false);
                }}
                className="px-2 py-1 text-[10px] text-gray-400 hover:text-white"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Large Touch Controls */}
      <div className="flex items-center justify-between gap-4 max-w-3xl mx-auto w-full pt-4 border-t border-gray-800">
        <button
          onClick={handlePrev}
          disabled={currentStepIdx === 0}
          className="flex-1 py-4 bg-gray-800 text-cream border-2 border-gray-700 rounded-2xl text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-700 transition-all"
          id="prev-step-btn"
        >
          &larr; Previous Step
        </button>

        <button
          onClick={handleNext}
          className="flex-1 py-4 bg-brand-orange text-white border-2 border-cream rounded-2xl text-sm font-bold btn-shadow hover:bg-orange-600 transition-all"
          id="next-step-btn"
        >
          {currentStepIdx === totalSteps - 1 ? "Finish Cooking 🎉" : "Complete & Next Step &rarr;"}
        </button>
      </div>
    </div>
  );
}
