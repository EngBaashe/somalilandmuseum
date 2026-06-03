"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  FiPlay,
  FiPause,
  FiVolume2,
  FiVolumeX,
  FiDownload,
  FiHeadphones,
  FiFilter,
  FiArrowLeft,
} from "react-icons/fi";
import { oralHistoryRecordings } from "../data";

interface OralHistoryRecording {
  id: number;
  speaker: string;
  topic: string;
  date: string;
  language: string;
  duration: string;
  category: string;
  transcript: string;
  audioUrl: string;
}

export default function OralHistoryPage() {
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTimeDisplay, setCurrentTimeDisplay] = useState("0:00");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  const categories = ["All", ...new Set(oralHistoryRecordings.map((r) => r.category))];
  const filtered =
    filter === "All"
      ? oralHistoryRecordings
      : oralHistoryRecordings.filter((r) => r.category === filter);

  useEffect(() => {
    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  const updateProgress = useCallback(() => {
    if (audioRef.current) {
      const percent = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(percent || 0);
      const minutes = Math.floor(audioRef.current.currentTime / 60);
      const seconds = Math.floor(audioRef.current.currentTime % 60);
      setCurrentTimeDisplay(`${minutes}:${seconds.toString().padStart(2, "0")}`);
    }
  }, []);

  const playRecording = (rec: OralHistoryRecording) => {
    if (playingId === rec.id && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      if (progressInterval.current) clearInterval(progressInterval.current);
      setPlayingId(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      if (progressInterval.current) clearInterval(progressInterval.current);
    }

    const audio = new Audio(rec.audioUrl);
    audio.volume = isMuted ? 0 : volume;
    audioRef.current = audio;
    setPlayingId(rec.id);
    setProgress(0);
    setCurrentTimeDisplay("0:00");

    audio.play().catch((err) => {
      console.error("Playback failed:", err);
      setPlayingId(null);
    });

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", () => {
      setPlayingId(null);
      setProgress(0);
      if (progressInterval.current) clearInterval(progressInterval.current);
    });

    progressInterval.current = setInterval(updateProgress, 200);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (audioRef.current && playingId !== null) {
      const seekTime = (newProgress / 100) * audioRef.current.duration;
      audioRef.current.currentTime = seekTime;
      const minutes = Math.floor(seekTime / 60);
      const seconds = Math.floor(seekTime % 60);
      setCurrentTimeDisplay(`${minutes}:${seconds.toString().padStart(2, "0")}`);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) audioRef.current.volume = val;
    if (val === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    } else {
      setIsMuted(!isMuted);
    }
  };

  const downloadAudio = (rec: OralHistoryRecording) => {
    const a = document.createElement("a");
    a.href = rec.audioUrl;
    a.download = `${rec.speaker}-${rec.topic}.mp3`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div
      className="bg-white text-black pt-[70px]"
      style={{ backgroundColor: "var(--color-white, #FFFFFF)", color: "var(--color-black, #000000)" }}
    >
      {/* Breadcrumb + Back Button (above hero) */}
      <div className="container-custom py-4 text-sm border-b border-gray-200">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap items-center gap-1 text-xs sm:text-sm" aria-label="Breadcrumb">
            <Link href="/" className="hover:opacity-70 transition" style={{ color: "var(--color-green, #4A7C59)" }}>
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/collections" className="hover:opacity-70 transition" style={{ color: "var(--color-green, #4A7C59)" }}>
              Collections
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600" aria-current="page">Oral History</span>
          </nav>
          <Link
            href="/collections"
            className="inline-flex items-center gap-1 text-sm text-gray-600 hover:opacity-70 transition shrink-0"
            style={{ color: "var(--color-green, #4A7C59)" }}
          >
            <FiArrowLeft size={14} /> Back to Collections
          </Link>
        </div>
      </div>

      {/* Hero Section with background image */}
      <section className="relative py-16 md:py-20" style={{ backgroundColor: "var(--color-green, #4A7C59)" }}>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="container-custom relative z-10 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-3">
            Oral History Archive
          </h1>
          <p className="text-white/90 max-w-2xl mx-auto text-sm md:text-base px-4">
            Listen to the voices of our elders – stories, poems, and testimonies
            that preserve Somaliland&apos;s living memory.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-custom py-8 md:py-12 px-4 sm:px-6">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  filter === cat
                    ? "bg-[#4A7C59] text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                style={
                  filter === cat
                    ? { backgroundColor: "var(--color-green, #4A7C59)" }
                    : {}
                }
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-500 flex items-center gap-1">
            <FiFilter size={14} /> {filtered.length} recordings
          </div>
        </div>

        {/* Recordings List */}
        <div className="space-y-6">
          {filtered.map((rec) => (
            <div
              key={rec.id}
              className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden transition hover:shadow-lg"
            >
              <div className="p-5 flex flex-col md:flex-row gap-5">
                {/* Left: Icon & Info */}
                <div className="flex md:flex-col items-center md:items-start gap-3 md:w-1/4">
                  <div
                    className="rounded-full p-3 text-white"
                    style={{ backgroundColor: "var(--color-green, #4A7C59)" }}
                  >
                    <FiHeadphones size={24} />
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="font-bold text-lg" style={{ color: "var(--color-green, #4A7C59)" }}>
                      {rec.speaker}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {rec.topic} • {rec.date} • {rec.language}
                    </p>
                  </div>
                </div>

                {/* Right: Audio Player */}
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => playRecording(rec)}
                      className="rounded-full p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2"
                      style={{ backgroundColor: "var(--color-red, #C8102E)" }}
                      aria-label={playingId === rec.id ? "Pause" : "Play"}
                    >
                      {playingId === rec.id ? <FiPause size={18} /> : <FiPlay size={18} />}
                    </button>
                    <span className="text-sm font-mono text-gray-700">
                      {playingId === rec.id ? currentTimeDisplay : "0:00"} / {rec.duration}
                    </span>

                    {/* Volume Control */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={toggleMute}
                        className="text-gray-600 hover:text-black"
                        aria-label={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <FiVolumeX size={18} /> : <FiVolume2 size={18} />}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-20 h-1.5 rounded-lg appearance-none cursor-pointer bg-gray-300"
                        style={{
                          accentColor: "var(--color-green, #4A7C59)",
                        }}
                      />
                    </div>

                    <button
                      onClick={() => downloadAudio(rec)}
                      className="text-gray-600 hover:text-black transition"
                      aria-label="Download recording"
                    >
                      <FiDownload size={18} />
                    </button>
                  </div>

                  {/* Progress Bar (only when active) */}
                  {playingId === rec.id && (
                    <div className="w-full">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="0.1"
                        value={progress}
                        onChange={handleSeek}
                        className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-gray-200"
                        style={{
                          accentColor: "var(--color-green, #4A7C59)",
                        }}
                        aria-label="Playback progress"
                      />
                    </div>
                  )}

                  {/* Transcript */}
                  <details className="mt-2">
                    <summary className="text-sm cursor-pointer hover:opacity-80 transition" style={{ color: "var(--color-red, #C8102E)" }}>
                      View transcript
                    </summary>
                    <div className="mt-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-700 max-h-60 overflow-y-auto">
                      {rec.transcript}
                    </div>
                  </details>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No recordings found in this category.
          </div>
        )}
      </div>
    </div>
  );
}