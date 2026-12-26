import React, { useState } from "react";
import { ArrowUpRight, Volume2, VolumeX, Image as ImageIcon } from "lucide-react";
import { playTactileClick, toggleAudio } from "./audio";

export default function App() {
  const [sfxOn, setSfxOn] = useState(true);
  const [expandedMedia, setExpandedMedia] = useState("01");

  const works = [
    {
      index: "01",
      name: "TINY HAUL",
      role: "ACTIVE BUILD",
      link: "./play/tiny-haul/index.html",
      isLive: true,
      media: {
        type: "image",
        src: "./tiny-haul-hero.png",
        caption: "SECTOR 7G // LIVE RIG RENDER"
      }
    },
    {
      index: "02",
      name: "NULL FREQUENCY",
      role: "IN DEVELOPMENT",
      link: null,
      isLive: false,
      media: null
    },
    {
      index: "03",
      name: "SUB-TERRA",
      role: "CONCEPT",
      link: null,
      isLive: false,
      media: null
    }
  ];

  return (
    <div className="min-h-screen bg-[#030304] text-[#F3F4F6] flex flex-col justify-between selection:bg-[#F3F4F6] selection:text-[#030304]">
      {/* Minimal Header */}
      <header className="border-b border-white/[0.08] px-6 sm:px-12 py-8 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-[0.25em] uppercase text-white">
          EGB STUDIO
        </span>
        <div className="flex items-center space-x-6">
          <a
            href="https://discord.gg/Uvb9HUJzcx"
            target="_blank"
            rel="noreferrer"
            onClick={() => playTactileClick(500)}
            className="text-xs font-mono tracking-wider text-zinc-500 hover:text-white transition-colors"
          >
            DISCORD
          </a>
          <button
            onClick={() => {
              const s = toggleAudio();
              setSfxOn(s);
              if (s) playTactileClick(500);
            }}
            className="flex items-center space-x-2 text-xs tracking-wider text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            {sfxOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="font-mono text-[11px]">{sfxOn ? "SOUND ON" : "MUTED"}</span>
          </button>
        </div>
      </header>

      {/* Hero / Studio Identity */}
      <main className="px-6 sm:px-12 py-16 sm:py-24 max-w-6xl w-full mx-auto flex-1 flex flex-col justify-center">
        <div className="space-y-12">
          <div>
            <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter text-white uppercase leading-none">
              EGB STUDIO
            </h1>
          </div>

          {/* Works & Projects List with Integrated Media */}
          <div className="pt-12 border-t border-white/[0.08] space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500 mb-6">
              WORKS & PROJECTS
            </div>

            <div className="divide-y divide-white/[0.06]">
              {works.map((item) => (
                <div key={item.index} className="py-6 space-y-4 group">
                  <div className="flex items-center justify-between px-2">
                    <div className="flex items-baseline space-x-6">
                      <span className="text-xs font-mono text-zinc-600 group-hover:text-zinc-400 transition-colors">
                        {item.index}
                      </span>
                      <span className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-200 group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex items-center space-x-6">
                      {item.media && (
                        <button
                          onClick={() => {
                            playTactileClick(450);
                            setExpandedMedia(expandedMedia === item.index ? null : item.index);
                          }}
                          className={`flex items-center space-x-1.5 text-xs font-mono tracking-wider transition-colors cursor-pointer ${
                            expandedMedia === item.index ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                          }`}
                        >
                          <ImageIcon size={13} />
                          <span>{expandedMedia === item.index ? "HIDE MEDIA" : "VIEW MEDIA"}</span>
                        </button>
                      )}

                      <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
                        {item.role}
                      </span>

                      {item.isLive ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => playTactileClick(640)}
                          className="flex items-center space-x-1 px-4 py-2 bg-white text-black text-xs font-mono font-medium uppercase tracking-wider hover:bg-zinc-200 transition-all rounded-sm"
                        >
                          <span>RUN BUILD</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <div className="w-8 h-8 flex items-center justify-center text-zinc-700">
                          —
                      </div>
                      )}
                    </div>
                  </div>

                  {/* Media Container (Picture/Video Display) */}
                  {item.media && expandedMedia === item.index && (
                    <div className="mt-4 px-2">
                      <div className="relative border border-white/[0.08] bg-[#08090B] rounded-sm overflow-hidden max-w-3xl">
                        {item.media.type === "image" ? (
                          <img
                            src={item.media.src}
                            alt={item.name}
                            className="w-full aspect-[16/9] object-cover filter contrast-[1.05] brightness-90"
                          />
                        ) : (
                          <video
                            src={item.media.src}
                            controls
                            autoPlay
                            loop
                            muted
                            className="w-full aspect-[16/9] object-cover"
                          />
                        )}
                        <div className="p-3 bg-[#0c0d10] border-t border-white/[0.08] flex justify-between items-center text-[11px] font-mono text-zinc-400">
                          <span>{item.media.caption}</span>
                          <span className="text-zinc-600">MEDIA ARCHIVE</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/[0.08] px-6 sm:px-12 py-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-500 gap-4">
        <span>© 2026 EGB STUDIO</span>
        <div className="flex items-center space-x-6">
          <a
            href="https://discord.gg/Uvb9HUJzcx"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            COMMUNITY DISCORD
          </a>
          <a
            href="https://egbstudio.itch.io/tiny-haul"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            ITCH.IO
          </a>
        </div>
        <span className="text-zinc-600">ALL RIGHTS RESERVED</span>
      </footer>
    </div>
  );
}