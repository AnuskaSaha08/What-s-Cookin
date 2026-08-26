"use client";

import { useState, useEffect, useRef } from "react";
import RecipeCard from "@/components/generate/RecipeCard";

export default function VoiceChefAssistantModal({ isOpen, onClose }) {
  const [status, setStatus] = useState("idle"); // idle | listening | processing | speaking | done
  const [transcript, setTranscript] = useState("");
  const [textQuery, setTextQuery] = useState("");
  const [textAnswer, setTextAnswer] = useState("");
  const [recipeResult, setRecipeResult] = useState(null);
  const [error, setError] = useState("");

  const recognitionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = true;
        rec.lang = "en-US";

        rec.onresult = (event) => {
          const text = Array.from(event.results)
            .map((result) => result[0].transcript)
            .join("");
          setTranscript(text);
        };

        rec.onerror = (err) => {
          console.warn("Speech recognition error:", err);
          setStatus("idle");
          setError("Microphone access unavailable. Type your query below!");
        };

        rec.onend = () => {
          // If we gathered a transcript, process it automatically
          if (transcript.trim()) {
            handleSendQuery(transcript);
          } else {
            setStatus("idle");
          }
        };

        recognitionRef.current = rec;
      }
    }
  }, [transcript]);

  if (!isOpen) return null;

  const startListening = () => {
    setError("");
    setTranscript("");
    setTextAnswer("");
    setRecipeResult(null);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
        setStatus("listening");
      } catch (err) {
        console.warn("Start recognition error:", err);
        setStatus("idle");
      }
    } else {
      setError("Native Speech Recognition not supported. Type your question below!");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleSendQuery = async (queryText) => {
    if (!queryText.trim()) return;
    setStatus("processing");
    setError("");

    try {
      const res = await fetch("/api/voice/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryText }),
      });

      if (!res.ok) throw new Error("Voice query failed");

      const data = await res.json();
      const textAns = data.textAnswer || "";
      const rec = data.recipe || (data.recipeName ? data : null);

      if (rec && typeof window !== "undefined") {
        try {
          const existing = JSON.parse(localStorage.getItem("generated_recipes") || "[]");
          const updated = [
            rec,
            ...existing.filter((r) => r.recipeName !== rec.recipeName),
          ];
          localStorage.setItem("generated_recipes", JSON.stringify(updated.slice(0, 30)));
        } catch (e) {}
      }

      setTextAnswer(textAns);
      setRecipeResult(rec);
      setStatus("speaking");

      // Speak response summary
      if ("speechSynthesis" in window) {
        const speechText = textAns || (rec ? `Here is a recipe for ${rec.recipeName}` : "Here is your response.");
        const utterance = new SpeechSynthesisUtterance(speechText);
        utterance.onend = () => setStatus("done");
        window.speechSynthesis.speak(utterance);
      } else {
        setStatus("done");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to process voice query. Please try again.");
      setStatus("idle");
    }
  };

  const handleTextSubmit = (e) => {
    e?.preventDefault?.();
    const activeQ = textQuery.trim() || transcript.trim();
    if (!activeQ) return;
    handleSendQuery(activeQ);
  };

  const handleClose = () => {
    stopListening();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setStatus("idle");
    setTranscript("");
    setTextQuery("");
    setTextAnswer("");
    setRecipeResult(null);
    setError("");
    onClose();
  };

  const activeQueryText = textQuery.trim() || transcript.trim();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border-2 border-dark rounded-2xl max-w-xl w-full p-6 card-shadow relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-cream border-2 border-dark font-bold hover:bg-brand-orange hover:text-white transition-all text-xs"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-brand-yellow border-2 border-dark rounded-2xl flex items-center justify-center text-2xl btn-shadow-sm">
            🎙️
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold">Voice Chef Assistant</h3>
            <p className="text-xs text-gray-500">Ask anything naturally about recipes or ingredients</p>
          </div>
        </div>

        {/* Status Indicator Badge */}
        <div className="text-center mb-6">
          {status === "idle" && (
            <span className="px-4 py-1.5 bg-cream border-2 border-dark/20 rounded-full text-xs font-bold text-gray-600">
              Ready — Click microphone or type below
            </span>
          )}
          {status === "listening" && (
            <span className="px-4 py-1.5 bg-red-500 text-white border-2 border-dark rounded-full text-xs font-extrabold pulse-ring">
              🎙️ Listening… Speak now
            </span>
          )}
          {status === "processing" && (
            <span className="px-4 py-1.5 bg-brand-orange text-white border-2 border-dark rounded-full text-xs font-extrabold animate-pulse">
              🤖 Gemini Chef is Thinking…
            </span>
          )}
          {status === "speaking" && (
            <span className="px-4 py-1.5 bg-brand-green text-dark border-2 border-dark rounded-full text-xs font-extrabold animate-pulse">
              🔊 Chef is Responding…
            </span>
          )}
          {status === "done" && (
            <span className="px-4 py-1.5 bg-brand-yellow text-dark border-2 border-dark rounded-full text-xs font-extrabold">
              ✨ Response Below
            </span>
          )}
        </div>

        {/* Mic Circle Button */}
        <div className="flex flex-col items-center justify-center my-4 space-y-3">
          <button
            onClick={status === "listening" ? stopListening : startListening}
            className={`w-24 h-24 rounded-full border-3 border-dark flex items-center justify-center text-4xl transition-all ${
              status === "listening"
                ? "bg-red-500 text-white scale-110 pulse-ring btn-shadow"
                : "bg-brand-yellow hover:bg-yellow-400 text-dark btn-shadow hover:scale-105"
            }`}
          >
            {status === "listening" ? "🛑" : "🎙️"}
          </button>
          <p className="text-xs font-bold text-gray-500">
            {status === "listening" ? "Click to Stop" : "Tap mic to speak"}
          </p>
        </div>

        {/* Live Query Display Box (Spoken vs Text) */}
        {activeQueryText && (
          <div className="p-4 bg-cream border-2 border-dark/20 rounded-xl text-center mb-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
              {textQuery.trim() ? "Text Query:" : "Spoken Query:"}
            </p>
            <p className="text-sm font-serif font-bold text-dark">"{activeQueryText}"</p>
          </div>
        )}

        {/* Text Input Fallback */}
        <form onSubmit={handleTextSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Or type: 'What can I cook with rice and garlic in 20 mins?'"
            value={textQuery}
            onChange={(e) => {
              setTextQuery(e.target.value);
            }}
            className="flex-1 px-4 py-3 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
          />
          <button
            type="submit"
            disabled={!activeQueryText || status === "processing"}
            className="px-4 py-3 bg-dark text-white border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            id="ask-chef-btn"
          >
            Ask Chef
          </button>
        </form>

        {error && <p className="text-xs font-bold text-red-500 text-center mb-4">{error}</p>}

        {/* Chef Answer Overview Box */}
        {textAnswer && (
          <div className="p-5 bg-cream border-2 border-dark rounded-2xl space-y-2 card-shadow-sm mb-6">
            <div className="flex items-center gap-2 text-brand-orange">
              <span className="text-xl">👨‍🍳</span>
              <h4 className="text-sm font-serif font-bold uppercase tracking-wider text-dark">
                Chef's Answer &amp; Overview
              </h4>
            </div>
            <p className="text-xs md:text-sm font-medium text-gray-700 whitespace-pre-line leading-relaxed">
              {textAnswer}
            </p>
          </div>
        )}

        {/* Recipe Result Card */}
        {recipeResult && (
          <div
            className="space-y-3 pt-4 border-t-2 border-dark/10"
            onClickCapture={(e) => {
              if (e.target.closest("a") || e.target.closest("button")) {
                handleClose();
              }
            }}
          >
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Suggested Recipe Result:
            </h4>
            <RecipeCard recipe={recipeResult} index={0} source="home" />
          </div>
        )}
      </div>
    </div>
  );
}
