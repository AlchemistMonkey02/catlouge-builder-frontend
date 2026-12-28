import React, { useEffect, useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, ImagePlus, X } from "lucide-react";

export default function AnglePhotoCarousel({
  image,
  images,
  onChangeGallery,
  fallbackSrc = "/assets/kota-doria/0X2A0389_db4c4b42-1d9b-405b-9ea0-664b5017af38.jpg",
}) {
  const trackRef = useRef(null);
  const uploadInputRef = useRef(null);
  const fallbackCaptureInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const prevLenRef = useRef(0);

  const gallery = Array.from(
    new Set(
      [image, ...(Array.isArray(images) ? images : [])]
        .map((x) => (typeof x === "string" ? x.trim() : (x?.url || "").trim()))
        .filter(Boolean)
    )
  ).slice(0, 6);

  const normalizeSrc = (raw) =>
    raw && (raw.startsWith("assets/") || raw.startsWith("uploads/")) ? `/${raw}` : raw;

  const scrollToIndex = (idx) => {
    const clamped = Math.max(0, Math.min(5, idx));
    setActiveIdx(clamped);
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({
      left: clamped * el.clientWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (gallery.length > prevLenRef.current) {
      scrollToIndex(Math.min(5, gallery.length - 1));
    }
    prevLenRef.current = gallery.length;
  }, [gallery.length]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, []);

  const closeCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  const openCamera = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      fallbackCaptureInputRef.current?.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      setIsCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      fallbackCaptureInputRef.current?.click();
    }
  };

  const snapPhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    closeCamera();
    if (!dataUrl) return;
    onChangeGallery((prevGallery) => {
      if (prevGallery.length >= 6 || prevGallery.includes(dataUrl)) return prevGallery;
      return [...prevGallery, dataUrl].slice(0, 6);
    });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIdx && idx >= 0 && idx <= 5) {
      setActiveIdx(idx);
    }
  };

  const addFiles = (fileList) => {
    const files = Array.from(fileList || []).slice(0, Math.max(0, 6 - gallery.length));
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || "");
        if (!dataUrl) return;
        onChangeGallery((prevGallery) => {
          if (prevGallery.length >= 6 || prevGallery.includes(dataUrl)) return prevGallery;
          return [...prevGallery, dataUrl].slice(0, 6);
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (idx) => {
    const next = gallery.filter((_, i) => i !== idx);
    onChangeGallery(() => next);
  };

  const nextNum = gallery.length + 1;
  const stepMsg =
    gallery.length < 3
      ? `Step ${nextNum} of 3 (Min Zaroori): Photo #${nextNum} upload ya capture karein`
      : gallery.length < 6
      ? `Min 3 photos poori! Photo #${nextNum} (Optional, Max 6) add karein`
      : "Sabhi 6 photos upload ho gayi!";

  return (
    <div
      style={{
        marginTop: "10px",
        padding: "12px",
        borderRadius: "10px",
        border: gallery.length < 3 ? "1.5px solid #dc2626" : "1px solid #16a34a",
        background: "#f8fafc",
        width: "100%",
        maxWidth: "100%",
        minWidth: 0,
        boxSizing: "border-box",
      }}
    >
      <style>{`.angle-carousel-track::-webkit-scrollbar { display: none; }`}</style>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
          gap: "8px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "0.82rem",
              fontWeight: 700,
              color: gallery.length < 3 ? "#b91c1c" : "#15803d",
            }}
          >
            Angle / Color Photos ({gallery.length}/6)
          </div>
          <div style={{ fontSize: "0.74rem", color: "#475569", marginTop: "2px" }}>
            {stepMsg}
          </div>
        </div>

        {gallery.length < 6 && (
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            <label
              className="btn btn-secondary"
              style={{ cursor: "pointer", padding: "5px 10px", fontSize: "0.75rem" }}
            >
              Upload Photo #{nextNum}
              <input
                ref={uploadInputRef}
                type="file"
                accept="image/*"
                multiple
                style={{ display: "none" }}
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
            <button
              type="button"
              className="btn btn-primary"
              onClick={openCamera}
              style={{ cursor: "pointer", padding: "5px 10px", fontSize: "0.75rem", display: "inline-flex", alignItems: "center", gap: "5px" }}
            >
              <Camera size={13} /> Capture Photo #{nextNum}
            </button>
            <input
              ref={fallbackCaptureInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: "none" }}
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>
        )}
      </div>

      {/* Carousel Container */}
      <div style={{ position: "relative", width: "100%", minWidth: 0 }}>
        <button
          type="button"
          onClick={() => scrollToIndex(activeIdx - 1)}
          disabled={activeIdx <= 0}
          aria-label="Previous photo"
          style={{
            position: "absolute",
            left: "4px",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 3,
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            border: "1px solid #cbd5e1",
            background: "rgba(255,255,255,0.92)",
            color: "#0f172a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: activeIdx <= 0 ? "default" : "pointer",
            opacity: activeIdx <= 0 ? 0.35 : 1,
            boxShadow: "0 2px 6px rgba(15,23,42,0.14)",
            padding: 0,
          }}
        >
          <ChevronLeft size={16} />
        </button>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="angle-carousel-track"
          style={{
            display: "flex",
            flexWrap: "nowrap",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            gap: 0,
            padding: 0,
            width: "100%",
            maxWidth: "100%",
            minWidth: 0,
            boxSizing: "border-box",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {[0, 1, 2, 3, 4, 5].map((slotIdx) => {
            const src = normalizeSrc(gallery[slotIdx]);
            return (
              <div
                key={slotIdx}
                onClick={() => {
                  if (!src && gallery.length < 6) {
                    uploadInputRef.current?.click();
                  }
                }}
                style={{
                  flex: "0 0 100%",
                  width: "100%",
                  height: "190px",
                  scrollSnapAlign: "start",
                  scrollSnapStop: "always",
                  boxSizing: "border-box",
                  position: "relative",
                  borderRadius: "10px",
                  border: src ? "1.5px solid #94a3b8" : "1.5px dashed #cbd5e1",
                  background: "#ffffff",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: !src && gallery.length < 6 ? "pointer" : "default",
                  boxShadow: src ? "0 2px 8px rgba(15,23,42,0.08)" : "none",
                }}
              >
                {src ? (
                  <>
                    <img
                      src={src}
                      alt={`Angle ${slotIdx + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        display: "block",
                        background: "#f8fafc",
                      }}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackSrc;
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        bottom: "6px",
                        left: "6px",
                        padding: "2px 6px",
                        borderRadius: "999px",
                        background: "rgba(15,23,42,0.75)",
                        color: "#ffffff",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                      }}
                    >
                      #{slotIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removePhoto(slotIdx);
                      }}
                      title="Remove photo"
                      style={{
                        position: "absolute",
                        top: "6px",
                        right: "6px",
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        border: "none",
                        background: "rgba(220,38,38,0.92)",
                        color: "#ffffff",
                        fontSize: "13px",
                        lineHeight: "22px",
                        cursor: "pointer",
                        padding: 0,
                        fontWeight: 700,
                      }}
                    >
                      ×
                    </button>
                  </>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "4px",
                      color: "#94a3b8",
                      padding: "8px",
                      textAlign: "center",
                    }}
                  >
                    <ImagePlus size={20} strokeWidth={1.75} />
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b" }}>
                      Photo #{slotIdx + 1}
                    </span>
                    <span style={{ fontSize: "0.64rem", color: "#94a3b8" }}>
                      {slotIdx < 3 ? "Zaroori" : "Optional"}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIdx + 1)}
          disabled={activeIdx >= 5}
          aria-label="Next photo"
          style={{
            position: "absolute",
            right: "4px",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 3,
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            border: "1px solid #cbd5e1",
            background: "rgba(255,255,255,0.92)",
            color: "#0f172a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: activeIdx >= 5 ? "default" : "pointer",
            opacity: activeIdx >= 5 ? 0.35 : 1,
            boxShadow: "0 2px 6px rgba(15,23,42,0.14)",
            padding: 0,
          }}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* All Uploaded Photos Thumbnail Strip (1-6) */}
      <div
        className="hide-on-mobile"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
          gap: "6px",
          marginTop: "10px",
        }}
      >
        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const raw = gallery[idx] || "";
          const src = normalizeSrc(raw);
          const isFilled = Boolean(src);
          const isActive = idx === activeIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Preview photo ${idx + 1}`}
              style={{
                position: "relative",
                aspectRatio: "1 / 1",
                borderRadius: "8px",
                overflow: "hidden",
                padding: 0,
                cursor: "pointer",
                background: isFilled ? "#f8fafc" : "#f1f5f9",
                border: isActive
                  ? "2px solid #16a34a"
                  : isFilled
                  ? "1.5px solid #86efac"
                  : "1px dashed #cbd5e1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isFilled ? (
                <>
                  <img
                    src={src}
                    alt={`Uploaded ${idx + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      display: "block",
                      background: "#f8fafc",
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackSrc;
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      bottom: "2px",
                      left: "2px",
                      padding: "1px 4px",
                      borderRadius: "4px",
                      background: "rgba(15,23,42,0.75)",
                      color: "#ffffff",
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    #{idx + 1}
                  </span>
                </>
              ) : (
                <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "#94a3b8" }}>
                  #{idx + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {isCameraOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.78)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "1rem",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "460px",
              padding: "1rem",
              borderRadius: "14px",
              background: "#ffffff",
              boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <strong style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.95rem", color: "#0f172a" }}>
                <Camera size={17} /> Capture Photo #{nextNum}
              </strong>
              <button
                type="button"
                onClick={closeCamera}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", padding: "4px" }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ borderRadius: "10px", overflow: "hidden", background: "#000", marginBottom: "12px" }}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ width: "100%", maxHeight: "320px", objectFit: "cover", display: "block" }}
              />
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={closeCamera}>
                Cancel
              </button>
              <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={snapPhoto}>
                Capture #{nextNum}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
