"use client";

import { useState, useRef } from "react";
import DetectedIngredientsReview from "./DetectedIngredientsReview";

export default function FridgeScannerModal({ isOpen, onClose, onIngredientsConfirmed }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null); // { ingredients, warning }
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  if (!isOpen) return null;

  const resetState = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setScanning(false);
    setScanResult(null);
    setError("");
    setIsDragging(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, WEBP).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size exceeds 10MB limit. Please choose a smaller photo.");
      return;
    }

    setError("");
    setSelectedImage(file);

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleScanImage = async () => {
    if (!selectedImage || !imagePreview) return;

    setScanning(true);
    setError("");

    try {
      const base64 = imagePreview.split(",")[1];
      const mimeType = selectedImage.type || "image/jpeg";

      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Image: base64, mimeType }),
      });

      if (res.status === 429) {
        setError("Rate limit reached. Please wait a minute before scanning again.");
        return;
      }

      if (!res.ok) {
        throw new Error("Scan request failed");
      }

      const data = await res.json();
      setScanResult({
        ingredients: data.ingredients || [],
        warning: data.warning || null,
      });
    } catch (err) {
      console.error("Scan error:", err);
      setError("Unable to process image. Please try a different or clearer photo.");
    } finally {
      setScanning(false);
    }
  };

  const handleConfirmed = (confirmedIngredients) => {
    onIngredientsConfirmed(confirmedIngredients);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm">
      <div className="bg-white border-2 border-dark rounded-2xl max-w-lg w-full p-6 card-shadow relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-cream border-2 border-dark font-bold hover:bg-brand-orange hover:text-white transition-all text-xs"
        >
          ✕
        </button>

        {/* If Scan Result Exists → Show Review Step */}
        {scanResult ? (
          <DetectedIngredientsReview
            detectedList={scanResult.ingredients}
            warning={scanResult.warning}
            onConfirm={handleConfirmed}
            onCancel={() => setScanResult(null)}
          />
        ) : (
          /* Upload / Preview Step */
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-orange/20 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
                📸
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold">Fridge Scanner</h3>
                <p className="text-xs text-gray-500">
                  Upload or snap a photo of your fridge/pantry
                </p>
              </div>
            </div>

            {/* Hidden File Inputs */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Dropzone / Preview Area */}
            {!imagePreview ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                  isDragging
                    ? "border-brand-orange bg-brand-orange/10 scale-[1.01]"
                    : "border-dark/30 bg-cream/50 hover:border-dark hover:bg-cream"
                }`}
              >
                <div className="w-16 h-16 bg-white border-2 border-dark rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl shadow-sm">
                  📥
                </div>
                <p className="text-sm font-bold text-dark mb-1">
                  Drag &amp; drop your photo here
                </p>
                <p className="text-xs text-gray-400 mb-4">
                  Supports JPG, PNG, WEBP (Max 10MB)
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="px-4 py-2 bg-dark text-white border border-dark rounded-xl text-xs font-bold hover:bg-brand-orange transition-colors"
                  >
                    📁 Browse Files
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      cameraInputRef.current?.click();
                    }}
                    className="px-4 py-2 bg-brand-yellow text-dark border border-dark rounded-xl text-xs font-bold hover:bg-yellow-400 transition-colors"
                  >
                    📷 Take Photo
                  </button>
                </div>
              </div>
            ) : (
              /* Image Preview Card */
              <div className="relative border-2 border-dark rounded-2xl overflow-hidden bg-dark/5">
                <img
                  src={imagePreview}
                  alt="Fridge scan preview"
                  className="w-full h-64 object-cover"
                />

                {/* Animated scan overlay when scanning */}
                {scanning && (
                  <div className="absolute inset-0 bg-dark/40 backdrop-blur-[2px] flex flex-col items-center justify-center text-white">
                    <div className="w-full h-1 bg-brand-orange absolute top-0 animate-pulse shadow-[0_0_15px_#FF5C00]" />
                    <div className="w-12 h-12 border-4 border-white border-t-brand-orange rounded-full animate-spin mb-3" />
                    <p className="text-sm font-extrabold tracking-wide">
                      Gemini Vision is Scanning…
                    </p>
                    <p className="text-xs opacity-80 mt-1">
                      Identifying vegetables, meats &amp; pantry items
                    </p>
                  </div>
                )}

                {/* Change photo button when not scanning */}
                {!scanning && (
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      setImagePreview(null);
                    }}
                    className="absolute top-3 right-3 px-3 py-1.5 bg-dark/80 text-white rounded-lg text-xs font-bold hover:bg-red-600 transition-colors"
                  >
                    Change Photo
                  </button>
                )}
              </div>
            )}

            {error && (
              <p className="text-xs font-bold text-red-500 text-center">
                ⚠️ {error}
              </p>
            )}

            {/* CTA Button */}
            {imagePreview && !scanning && (
              <button
                onClick={handleScanImage}
                className="w-full py-3.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-sm font-bold btn-shadow hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
              >
                ✨ Scan with AI Chef
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
