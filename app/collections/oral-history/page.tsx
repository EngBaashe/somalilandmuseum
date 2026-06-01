"use client";

import { useState } from "react";
import { FiPlay, FiPause, FiVolume2, FiDownload, FiHeadphones } from "react-icons/fi";
import { oralHistoryRecordings } from "../data";

export default function OralHistoryPage() {
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(oralHistoryRecordings.map(r => r.category))];
  const filtered = filter === "All" ? oralHistoryRecordings : oralHistoryRecordings.filter(r => r.category === filter);

  return (
    <div className="bg-white text-charcoal">
      <section className="relative bg-gradient-to-r from-deep-green to-green text-white py-16">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/heroimage.jpg')" }} />
        <div className="container-custom text-center">
          <h1 className="text-4xl font-serif font-bold">Oral History Archive</h1>
          <p className="text-beige/90 max-w-2xl mx-auto mt-2">Listen to the voices of our elders – stories, poems, and testimonies that preserve Somaliland's living memory.</p>
        </div>
      </section>

      <div className="container-custom py-12">
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-1 rounded-full ${filter === cat ? "bg-green text-white" : "bg-beige/20"}`}>{cat}</button>
          ))}
        </div>

        <div className="space-y-6">
          {filtered.map(rec => (
            <div key={rec.id} className="bg-white rounded-xl shadow-md p-5 border border-beige/30">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="w-full md:w-1/4">
                  <div className="bg-beige/20 rounded-full w-16 h-16 flex items-center justify-center text-2xl"><FiHeadphones /></div>
                  <h3 className="font-bold text-deep-green mt-2">{rec.speaker}</h3>
                  <p className="text-sm text-charcoal/60">{rec.topic} • {rec.date} • {rec.language}</p>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <button onClick={() => setPlayingId(playingId === rec.id ? null : rec.id)} className="bg-gold text-white p-2 rounded-full">
                      {playingId === rec.id ? <FiPause /> : <FiPlay />}
                    </button>
                    <span className="text-sm">{rec.duration}</span>
                    <button className="text-gold"><FiVolume2 /></button>
                    <button className="text-gold"><FiDownload /></button>
                  </div>
                  {playingId === rec.id && (
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="w-1/3 h-full bg-gold rounded-full"></div>
                    </div>
                  )}
                  <details className="mt-3">
                    <summary className="text-sm text-gold cursor-pointer">View transcript</summary>
                    <div className="mt-2 p-3 bg-beige/10 rounded text-sm text-charcoal/80">{rec.transcript}</div>
                  </details>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}