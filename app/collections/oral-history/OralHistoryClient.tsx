// app/collections/oral-history/OralHistoryClient.tsx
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

interface OralHistoryClientProps {
  initialRecordings: OralHistoryRecording[];
}

export default function OralHistoryClient({
  initialRecordings,
}: OralHistoryClientProps) {
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTimeDisplay, setCurrentTimeDisplay] = useState("0:00");
  const [headerHeight, setHeaderHeight] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  const categories = ["All", ...new Set(initialRecordings.map((r) => r.category))];
  const filtered =
    filter === "All"
      ? initialRecordings
      : initialRecordings.filter((r) => r.category === filter);

  // Dynamic header height for sticky bar
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const updateHeaderHeight = () => {
      setHeaderHeight(header.getBoundingClientRect().height);
    };

    updateHeaderHeight();

    const resizeObserver = new ResizeObserver(updateHeaderHeight);
    resizeObserver.observe(header);
    window.addEventListener("scroll", updateHeaderHeight);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateHeaderHeight);
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  // Cleanup on unmount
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
    <div className="bg-white text-charcoal">
      {/* Breadcrumb */}
      <div className="border-b border-green-100/60 bg-green-50/30">
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-green-700 hover:text-green-900 transition">Home</Link>
              <span className="text-green-300">/</span>
              <Link href="/collections" className="text-green-700 hover:text-green-900 transition">Collections</Link>
              <span className="text-green-300">/</span>
              <span className="text-green-800/80 font-medium" aria-current="page">Oral History</span>
            </nav>
            <Link
              href="/collections"
              className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 transition shrink-0"
            >
              <FiArrowLeft size={14} /> Back to Collections
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-16 md:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-3 drop-shadow">
            Oral History Archive
          </h1>
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-green-50/90 px-2">
            Listen to the voices of our elders – stories, poems, and testimonies
            that preserve Somaliland&apos;s living memory.
          </p>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div
        ref={filterBarRef}
        className="sticky z-30 bg-white border-b border-green-100/60 shadow-sm"
        style={{ top: `${headerHeight}px` }}
      >
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    filter === cat
                      ? "bg-green-600 text-white shadow-md"
                      : "bg-green-50 text-green-700 hover:bg-green-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="text-sm text-green-600/70 flex items-center gap-1">
              <FiFilter size={14} /> {filtered.length} recordings
            </div>
          </div>
        </div>
      </div>

      {/* Recordings List */}
      <section className="py-12 md:py-16">
        <div className="container-custom px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-green-600/70">No recordings found in this category.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filtered.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white rounded-xl shadow-sm border border-green-100/60 overflow-hidden transition hover:shadow-md"
                >
                  <div className="p-5 flex flex-col md:flex-row gap-5">
                    {/* Left: Icon & Info */}
                    <div className="flex md:flex-col items-center md:items-start gap-3 md:w-1/4">
                      <div className="rounded-full p-3 bg-green-600 text-white">
                        <FiHeadphones size={24} />
                      </div>
                      <div className="text-center md:text-left">
                        <h3 className="font-bold text-lg text-green-800">
                          {rec.speaker}
                        </h3>
                        <p className="text-sm text-green-600/70">
                          {rec.topic} • {rec.date} • {rec.language}
                        </p>
                      </div>
                    </div>

                    {/* Right: Audio Player */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => playRecording(rec)}
                          className="rounded-full p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-400 bg-amber-500 hover:bg-amber-600"
                          aria-label={playingId === rec.id ? "Pause" : "Play"}
                        >
                          {playingId === rec.id ? <FiPause size={18} /> : <FiPlay size={18} />}
                        </button>
                        <span className="text-sm font-mono text-green-700">
                          {playingId === rec.id ? currentTimeDisplay : "0:00"} / {rec.duration}
                        </span>

                        {/* Volume Control */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={toggleMute}
                            className="text-green-600 hover:text-green-800"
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
                            className="w-20 h-1.5 rounded-lg appearance-none cursor-pointer bg-green-200"
                            style={{ accentColor: "var(--color-green, #4A7C59)" }}
                          />
                        </div>

                        <button
                          onClick={() => downloadAudio(rec)}
                          className="text-green-600 hover:text-green-800 transition"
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
                            className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-green-200"
                            style={{ accentColor: "var(--color-green, #4A7C59)" }}
                            aria-label="Playback progress"
                          />
                        </div>
                      )}

                      {/* Transcript */}
                      <details className="mt-2">
                        <summary className="text-sm cursor-pointer hover:opacity-80 transition text-amber-600 font-medium">
                          View transcript
                        </summary>
                        <div className="mt-2 p-3 bg-green-50 rounded-lg text-sm text-green-800 max-h-60 overflow-y-auto border border-green-100/60">
                          {rec.transcript}
                        </div>
                      </details>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}