import React, { useState, useEffect } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface SlideItem {
  id: "video" | "audio" | "chat";
  num: string;
  label: string;
  image: string;
  leftTag: string;
  rightTag: string;
  screenBadge: string;
  timer: string;
}

const SLIDES: SlideItem[] = [
  {
    id: "video",
    num: "01",
    label: "1-on-1 HD Video Call",
    image: "/images/video_call_preview.png",
    leftTag: "1080p / LIVE STREAM",
    rightTag: "AES-256 / PRIVATE",
    screenBadge: "1080p • LIVE",
    timer: "00:36",
  },
  {
    id: "audio",
    num: "02",
    label: "Crystal Voice Rooms",
    image: "/images/audio_call_preview.png",
    leftTag: "OPUS HD / 99% AI CLEAR",
    rightTag: "AES-256 / PRIVATE",
    screenBadge: "OPUS HD • LIVE",
    timer: "04:12",
  },
  {
    id: "chat",
    num: "03",
    label: "Encrypted Instant Chat",
    image: "/images/chat_preview.png",
    leftTag: "REAL-TIME / SYNC",
    rightTag: "AES-256 / VAULT",
    screenBadge: "ENCRYPTED • E2E",
    timer: "ACTIVE",
  },
];

function QPairHeartMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M17.5 28.5C17.5 28.5 5 20.4 5 11.2C5 6.8 8.4 3.5 12.6 3.5C15.1 3.5 17.3 4.8 18.5 6.8C19.7 4.8 21.9 3.5 24.4 3.5C28.6 3.5 32 6.8 32 11.2C32 14.5 30.3 17.6 27.9 20.4"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.2 13.5C23.4 13.5 25.1 15.2 25.1 17.4C25.1 20.8 20.5 24.1 18.5 25.5C16.5 24.1 11.9 20.8 11.9 17.4C11.9 15.2 13.6 13.5 15.8 13.5C17.1 13.5 18 14.2 18.5 15C19 14.2 19.9 13.5 21.2 13.5Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 25.5L26.5 29"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LeftPhoneScreen({ slide }: { slide: SlideItem }) {
  return (
    <div className="relative h-[540px] sm:h-[580px] lg:h-[clamp(470px,70vh,650px)] w-full rounded-[2.1rem] lg:rounded-[2.35rem] overflow-hidden bg-gradient-to-b from-[#3A101D] via-[#260912] to-[#140409] flex flex-col justify-between text-white">
      {/* Warm Studio Ambient Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at   50% 42%, rgba(207, 69, 92, 0.34) 0%, rgba(122, 24, 48, 0.14) 48%, rgba(18, 4, 9, 0.92) 100%)",
        }}
      />

      {/* Top Burgundy App Header Overlay */}
      <div className="relative z-10 bg-gradient-to-b from-[#5E1C2C]/95 via-[#5E1C2C]/75 to-transparent pt-3 pb-4 px-4">
        {/* iOS Status Bar + Dynamic Island */}
        <div className="flex items-center justify-between text-[10px] font-semibold text-white/95 mb-3">
          <span>9:41</span>
          <div className="w-[74px] h-[20px] bg-black rounded-full flex items-center justify-end pr-2 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-[#1C2430] ring-1 ring-white/10" />
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
              <path d="M2 20h3v-6H2v6zm5 0h3v-9H7v9zm5 0h3V7h-3v13zm5 0h3V3h-3v17z" />
            </svg>
            <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 00-6 0zm-4-4l2 2a7.074 7.074 0 0110 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
            </svg>
            <div className="w-4 h-2.5 border border-white/80 rounded-[3px] p-[1px] flex items-center">
              <div className="w-full h-full bg-white rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* App Nav Bar */}
        <div className="flex items-center justify-between text-white">
          <span className="text-sm opacity-85">&lsaquo;</span>
          <div className="flex items-center gap-1.5">
            <QPairHeartMark className="w-4 h-4 text-white" />
            <span className="text-xs font-bold tracking-tight">QPair</span>
          </div>
          <span className="text-xs tracking-widest opacity-85">•••</span>
        </div>
      </div>

      {/* Top-Left Live Pill & Top-Right PiP Self View */}
      <div className="relative z-10 px-3.5 flex items-start justify-between">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[9px] font-semibold text-white tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B81] animate-pulse" />
          <span>{slide.screenBadge}</span>
        </div>

        {/* Clean PiP Self-View Card */}
        <div className="w-14 h-[74px] rounded-xl overflow-hidden border border-white/25 shadow-lg bg-gradient-to-b from-[#4E1627] to-[#220810] flex flex-col items-center justify-center relative">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F3A6B4] to-[#9B223C] flex items-center justify-center text-[10px] font-bold text-white shadow-inner">
            You
          </div>
          <span className="text-[7px] text-white/70 mt-1 font-medium">HD Cam</span>
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
      </div>

      {/* Center Native Call / Voice Stage (No phone-inside-phone image) */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 text-center">
        {slide.id === "audio" ? (
          <>
            {/* Opus HD Voice Room Visualizer */}
            <div className="relative flex items-center justify-center mb-4">
              <span className="absolute w-28 h-28 rounded-full border border-[#FF9AA8]/25 animate-ping" />
              <span className="absolute w-24 h-24 rounded-full border border-[#CF455C]/40" />
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#9B223C] to-[#591122] border-2 border-[#FF9AA8]/60 flex items-center justify-center shadow-[0_0_30px_rgba(207,69,92,0.5)]">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
            </div>
            <p className="text-sm font-semibold text-white">Crystal Voice Room</p>
            <p className="text-[10px] text-[#FF9AA8] mt-1">99% AI Noise Suppression • Active</p>
            <div className="flex items-center justify-center gap-1 mt-4 h-6">
              {[35, 70, 95, 50, 85, 100, 60, 90, 45, 75, 55, 80, 40].map((h, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-gradient-to-t from-[#9B223C] to-[#FF9AA8]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </>
        ) : (
          <>
            {/* 1-on-1 HD Video Call Caller Stage */}
            <div className="relative flex items-center justify-center mb-3.5">
              <span className="absolute w-28 h-28 rounded-full bg-[#CF455C]/25 blur-xl" />
              <span className="absolute w-24 h-24 rounded-full border border-[#FF9AA8]/30" />
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F7D6DC] via-[#D97A8D] to-[#7A1830] p-[2.5px] shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
                <div className="w-full h-full rounded-full bg-gradient-to-b from-[#4B1525] to-[#230811] flex flex-col items-center justify-center">
                  <span className="font-serif italic text-2xl font-semibold text-white">A</span>
                </div>
              </div>
              <span className="absolute -bottom-1 px-2 py-0.5 rounded-full bg-emerald-500/90 text-[8px] font-bold text-white tracking-wider uppercase shadow">
                HD Live
              </span>
            </div>
            <p className="text-sm font-semibold text-white">Ananya Sharma</p>
            <p className="text-[10px] text-white/65 mt-0.5">
              {slide.id === "chat" ? "AES-256 Encrypted Session" : "Sub-150ms • AR Beauty Filter"}
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[9px] text-[#FF9AA8]">
              <span>♥</span>
              <span>Live Reactions Ready</span>
            </div>
          </>
        )}
      </div>

      {/* Bottom Call Gradient + Timer + Controls */}
      <div className="relative z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-5 pb-5 px-4 flex flex-col items-center gap-3">
        <span className="px-3 py-0.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] font-medium text-white/95 tracking-wider">
          {slide.timer}
        </span>

        {/* 5 Call Action Buttons */}
        <div className="flex items-center justify-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#9B203B] shadow-md">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#B91C3B] flex items-center justify-center text-white shadow-lg shadow-[#B91C3B]/40">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 01-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 00-2.67-1.85.996.996 0 01-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" />
            </svg>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white text-xs font-bold">
            •••
          </div>
        </div>
      </div>
    </div>
  );
}

function RightPhoneScreen({ slide }: { slide: SlideItem }) {
  return (
    <div className="relative h-[540px] sm:h-[580px] lg:h-[clamp(470px,70vh,650px)] w-full rounded-[2.1rem] lg:rounded-[2.35rem] overflow-hidden bg-gradient-to-b from-[#FCF9F6] via-[#F7EFEA] to-[#EFE5DF] flex flex-col justify-between text-[#3B0B1A]">
      {/* Subtle Warm Ambient Rose Glow */}
      <div className="absolute top-16 -right-12 w-40 h-40 rounded-full bg-[#CF455C]/10 blur-2xl pointer-events-none" />
      <div className="absolute bottom-16 -left-10 w-36 h-36 rounded-full bg-[#9B223C]/10 blur-2xl pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 bg-gradient-to-b from-[#5E1C2C] to-[#461121] border-b border-[#9B203B]/20 pt-3 pb-3 px-4 text-white">
        <div className="flex items-center justify-between text-[10px] font-semibold text-white/95 mb-2.5">
          <span>9:41</span>
          <div className="w-[74px] h-[20px] bg-black rounded-full flex items-center justify-end pr-2 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-[#1C2430] ring-1 ring-white/10" />
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
              <path d="M2 20h3v-6H2v6zm5 0h3v-9H7v9zm5 0h3V7h-3v13zm5 0h3V3h-3v17z" />
            </svg>
            <div className="w-4 h-2.5 border border-white/80 rounded-[3px] p-[1px] flex items-center">
              <div className="w-full h-full bg-white rounded-[1px]" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm opacity-80">&lsaquo;</span>
            <div className="relative">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F3A6B4] to-[#9B223C] border border-white/30 flex items-center justify-center text-[10px] font-bold text-white">
                A
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#461121]" />
            </div>
            <div className="text-left">
              <p className="text-[11px] font-bold leading-tight text-white">Ananya</p>
              <p className="text-[8px] text-[#FF9AA8] font-medium">AES-256 Vault • Online</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-white/85">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Middle Light-Mode Interactive Chat Stream */}
      <div className="relative z-10 flex-1 px-3.5 py-3 flex flex-col justify-between overflow-hidden">
        {/* Encryption Pill */}
        <div className="mx-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/85 border border-[#9B203B]/15 text-[8px] text-[#7D5862] tracking-wide shadow-2xs">
          <svg className="w-2.5 h-2.5 text-[#9B223C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>End-to-End Encrypted • {slide.num}</span>
        </div>

        {/* Messages Stack */}
        <div className="space-y-2.5 my-auto py-2">
          {/* Incoming Message */}
          <div className="max-w-[84%] rounded-2xl rounded-tl-sm bg-white/95 backdrop-blur-md border border-[#9B203B]/12 px-3 py-2 text-left shadow-xs">
            <p className="text-[10px] leading-relaxed text-[#3B0B1A]">
              {slide.id === "audio"
                ? "Voice room audio is super crisp! Zero background noise."
                : "Just hopped on QPair — ready for our 1080p catch-up?"}
            </p>
            <span className="block text-[8px] text-[#8A6B73] mt-1">9:39 PM</span>
          </div>

          {/* Outgoing Burgundy Bubble */}
          <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-[#9B223C] to-[#741328] px-3 py-2 text-left shadow-md">
            <p className="text-[10px] leading-relaxed text-white">
              {slide.id === "chat"
                ? "Yes! Everything here stays locked in our AES-256 vault."
                : "Starting the call now — sub-150ms latency feels instant!"}
            </p>
            <span className="block text-[8px] text-white/75 text-right mt-1">9:40 PM ✓✓</span>
          </div>

          {/* Second Incoming Bubble */}
          <div className="max-w-[78%] rounded-2xl rounded-tl-sm bg-white/95 backdrop-blur-md border border-[#9B203B]/12 px-3 py-2 text-left shadow-xs">
            <p className="text-[10px] leading-relaxed text-[#3B0B1A]">
              Sending you that snapshot from earlier ♥
            </p>
            <span className="block text-[8px] text-[#8A6B73] mt-1">9:41 PM</span>
          </div>

          {/* Mini Encrypted Vault Media Card */}
          <div className="ml-auto w-[82%] rounded-2xl overflow-hidden border border-[#9B203B]/15 bg-white/95 p-2.5 shadow-sm flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-[#9B203B]/10 flex items-center justify-center shrink-0 text-[#9B223C]">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-left min-w-0">
                <p className="text-[9px] font-semibold text-[#3B0B1A] truncate">Private Moment.jpg</p>
                <p className="text-[7.5px] text-[#7D5862]">AES-256 Protected</p>
              </div>
            </div>
            <span className="px-1.5 py-0.5 rounded-full bg-[#9B203B]/10 text-[8px] font-semibold text-[#9B223C] shrink-0">
              ♥ 2
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Message Input Bar */}
      <div className="relative z-10 px-3 pb-4 pt-2 border-t border-[#9B203B]/10 bg-white/85 backdrop-blur-md flex items-center gap-2">
        <div className="flex-1 rounded-full bg-[#F5ECE7] border border-[#9B203B]/15 px-3 py-1.5 text-[10px] text-[#7D5862] text-left">
          Message privately...
        </div>
        <div className="w-7 h-7 rounded-full bg-gradient-to-b from-[#9B223C] to-[#741328] flex items-center justify-center text-white shrink-0 shadow-md">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PhoneMockup({
  slide,
  side,
  flat = false,
}: {
  slide: SlideItem;
  side: "left" | "right";
  flat?: boolean;
}) {
  const isLeft = side === "left";

  return (
    <div
      className="relative select-none"
      style={{ perspective: "1200px" }}
    >
      {/* 3D Tilted Titanium Smartphone Shell */}
      <div
        className="relative w-[265px] sm:w-[285px] lg:w-[clamp(235px,21vw,305px)] rounded-[2.7rem] lg:rounded-[3.1rem] p-[4px] lg:p-[5px] bg-gradient-to-b from-[#8A827E] via-[#3B3635] to-[#6E6764] shadow-[0_24px_50px_-14px_rgba(38,8,18,0.42)] transition-transform duration-500 ease-out"
        style={{
          transform: flat
            ? "none"
            : isLeft
              ? "rotateY(16deg) rotateX(3deg) rotateZ(-3deg)"
              : "rotateY(-16deg) rotateX(3deg) rotateZ(3deg)",
        }}
      >
        {/* Inner Black Glass Bezel */}
        <div className="relative rounded-[2.35rem] lg:rounded-[2.7rem] bg-[#110D0E] p-[6px] lg:p-[8px] overflow-hidden">
          {isLeft ? <LeftPhoneScreen slide={slide} /> : <RightPhoneScreen slide={slide} />}
        </div>
      </div>

      {/* Floating Glass Tag Badge */}
      {/* {isLeft ? (
        <div className="hidden lg:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/65 backdrop-blur-md border border-white/80 shadow-[0_12px_30px_rgba(40,10,20,0.12)] absolute bottom-24 -left-8 z-20">
          <span className="w-2 h-2 rounded-full bg-[#D99B8E]" />
          <span className="text-[10px] font-semibold tracking-[0.12em] text-[#4A202C] uppercase whitespace-nowrap">
            {slide.leftTag}
          </span>
        </div>
      ) : (
        <div className="hidden lg:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#7B283C]/85 backdrop-blur-md border border-white/20 shadow-[0_12px_30px_rgba(0,0,0,0.28)] absolute bottom-24 -right-6 z-20">
          <span className="w-2 h-2 rounded-full bg-[#FF9AA8]" />
          <span className="text-[10px] font-semibold tracking-[0.12em] text-white/95 uppercase whitespace-nowrap">
            {slide.rightTag}
          </span>
        </div>
      )} */}
    </div>
  );
}

export default function HeroSection({ onOpenContact }: { onOpenContact: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [mobilePhoneView, setMobilePhoneView] = useState<"left" | "right">("left");
  const [scrollOffset, setScrollOffset] = useState(0);
  const { ref: heroRef, isVisible } = useScrollReveal<HTMLElement>(0.12);

  useEffect(() => {
    const onScroll = () => {
      setScrollOffset(Math.min(window.scrollY, 500));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const activeSlide = SLIDES[activeIndex];

  const handleSelect = (idx: number) => {
    setIsAutoPlaying(false);
    setActiveIndex(idx);
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen lg:h-[100dvh] lg:min-h-[650px] lg:max-h-[960px] pt-24 pb-10 lg:pt-20 lg:pb-4 overflow-hidden bg-transparent text-[#3B0B1A] flex flex-col justify-between"
    >
      {/* Warm Subtle Studio Radial Highlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.55) 0%, transparent 68%)",
        }}
      />

      {/* Right-Side Deep Wine Vertical Panel (Desktop / Laptop) */}
      <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[19%] bg-gradient-to-b from-[#461121] via-[#3D0D1B] to-[#320915] pointer-events-none z-0" />

      {/* Delicate Orbital Arc Lines Behind Showcase (Desktop / Laptop) */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="230" cy="455" r="245" stroke="#9B203B" strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="1195" cy="455" r="245" stroke="#D69AA6" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="280" y1="665" x2="1150" y2="665" stroke="#9B203B" strokeOpacity="0.2" strokeWidth="1" />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-8 flex-1 flex flex-col justify-between lg:min-h-0">
        {/* Top Centered QPair Brand Lockup */}
        <div className="flex items-center justify-center gap-2 pt-1 pb-4 lg:pb-0 shrink-0">
          <QPairHeartMark className="w-6 h-6 lg:w-7 lg:h-7 text-[#5B1328]" />
          <span className="text-lg lg:text-xl font-bold tracking-tight text-[#4A1021]">QPair</span>
        </div>

        {/* 3-Column Editorial Stage (Desktop/Laptop) & Stacked Flow (Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 my-auto py-2 lg:py-0">
          {/* Left Phone Mockup (Desktop/Laptop Only — Slides & Tilts In From Left + Parallax) */}
          <div
            className={`hidden lg:flex lg:col-span-3 justify-center xl:justify-end pr-2 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible
                ? "opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0"
                : "opacity-0 -translate-x-16 translate-y-6 scale-95 -rotate-3"
              }`}
            style={{
              transform: isVisible ? `translateY(${scrollOffset * 0.05}px)` : undefined,
            }}
          >
            <PhoneMockup slide={activeSlide} side="left" />
          </div>

          {/* Center Editorial Content */}
          <div
            className={`lg:col-span-6 text-center max-w-2xl mx-auto px-1 sm:px-2 space-y-4 lg:space-y-[clamp(0.75rem,1.8vh,1.5rem)] transition-all duration-700 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-[0.98]"
              }`}
          >
            {/* Eyebrow */}
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7D5862]">
              QPAIR &nbsp;/&nbsp; DIGITALRAIZ
            </p>

            {/* Headline */}
            <h1 className="text-[28px] sm:text-4xl lg:text-[clamp(30px,3.1vw,46px)] font-bold tracking-[-0.025em] text-[#3B0B1A] leading-[1.15]">
              Connect &amp; Talk in{" "}
              <span className="font-serif italic font-semibold tracking-[-0.01em]">
                Real-Time
              </span>
              <br />
              Video Call, Voice Call &amp; Chat
            </h1>

            {/* Subtitle */}
            <p className="text-[13px] sm:text-[15px] lg:text-[clamp(13px,1.05vw,15px)] text-[#6B535A] leading-relaxed max-w-lg mx-auto font-normal">
              Stay close with crystal-clear calls and private conversations.
              <br className="hidden sm:inline" /> Built for meaningful moments, wherever you are.
            </p>

            {/* 01 / 02 / 03 Interactive Feature Selector */}
            {/* <div className="pt-1 max-w-xl mx-auto">
              <div className="grid grid-cols-3 gap-2">
                {SLIDES.map((slide, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={slide.id}
                      onClick={() => handleSelect(idx)}
                      className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                    >
                      <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-0.5 sm:gap-1.5 pb-2">
                        <span
                          className={`font-serif italic text-sm sm:text-[17px] transition-colors ${isActive
                            ? "text-[#7A1830] font-semibold"
                            : "text-[#8A6B73] group-hover:text-[#5B1328]"
                            }`}
                        >
                          {slide.num}
                        </span>
                        <span
                          className={`text-[10px] sm:text-xs font-medium tracking-tight leading-tight transition-colors ${isActive
                            ? "text-[#3B0B1A] font-semibold"
                            : "text-[#6B535A] group-hover:text-[#3B0B1A]"
                            }`}
                        >
                          {slide.label}
                        </span>
                      </div>

               
                      <div className="relative w-full h-[1px] bg-[#9B203B]/25 flex items-center justify-center">
                        <span
                          className={`h-[2px] absolute left-0 right-0 transition-all duration-300 ${isActive ? "bg-[#8A1B34] opacity-100" : "opacity-0"
                            }`}
                        />
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 relative z-10 ${isActive
                            ? "bg-[#7A1830] scale-125"
                            : "bg-[#9B203B]/45 group-hover:bg-[#7A1830]"
                            }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div> */}

            {/* Primary CTA & Store Badges */}
            <div className="pt-1 lg:pt-2 flex flex-col items-center gap-3 lg:gap-3.5">
              <button
                onClick={onOpenContact}
                className="px-7 sm:px-8 py-3 lg:py-3.5 rounded-xl bg-gradient-to-b from-[#9B223C] to-[#741328] hover:from-[#AD2845] hover:to-[#841830] text-white text-xs sm:text-[13px] font-semibold tracking-wide inline-flex items-center gap-2.5 shadow-[0_12px_28px_-6px_rgba(122,24,48,0.45)] hover:shadow-[0_16px_32px_-6px_rgba(122,24,48,0.55)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Download QPair App</span>
                <span aria-hidden="true">&rarr;</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 pt-1">
                <button
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white/95 hover:bg-white border border-[#9B203B]/25 hover:border-[#9B223C] text-left text-[#2A141A] shadow-[0_10px_24px_-8px_rgba(59,11,26,0.18)] hover:shadow-[0_14px_28px_-8px_rgba(122,24,48,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current shrink-0 text-[#3B0B1A]" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.54c.64-.78 1.08-1.85.96-2.93-.93.04-2.06.62-2.73 1.4-.6.7-.1.13-1.73-.97 2.92.09.04.19.04.28.04.9.04 2.01-.56 2.74-1.37z" />
                  </svg>
                  <span className="leading-tight">
                    <span className="block text-[9px] text-[#7D5862] font-semibold uppercase tracking-wider">Download on the</span>
                    <span className="block text-[13px] font-bold text-[#3B0B1A]">App Store</span>
                  </span>
                </button>

                <a
                  href="https://play.google.com/store/apps/details?id=com.talkraiz.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white/95 hover:bg-white border border-[#9B203B]/25 hover:border-[#9B223C] text-left text-[#2A141A] shadow-[0_10px_24px_-8px_rgba(59,11,26,0.18)] hover:shadow-[0_14px_28px_-8px_rgba(122,24,48,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M3.6 2.4C3.2 2.7 3 3.3 3 4v16c0 .7.2 1.3.6 1.6l9.4-9.6L3.6 2.4z" />
                    <path fill="#34A853" d="M15.3 10.7L12.5 8 3.6 17.1l11.7-6.4z" />
                    <path fill="#FBBC05" d="M17.4 9.6l-2.1 1.1-2.8-2.8 2.8-2.8 2.1 1.4c.4.2.6.6.6 1 0 .4-.2.8-.6 1.1z" />
                    <path fill="#EA4335" d="M3.6 21.6l8.9-9.1 2.8 2.8-11.7 6.3z" />
                  </svg>
                  <span className="leading-tight">
                    <span className="block text-[9px] text-[#7D5862] font-semibold uppercase tracking-wider">Get it on</span>
                    <span className="block text-[13px] font-bold text-[#3B0B1A]">Google Play</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Phone Mockup (Desktop/Laptop Only — Counter-Slides From Right + Opposite Parallax) */}
          <div
            className={`hidden lg:flex lg:col-span-3 justify-center xl:justify-start pl-2 transition-all duration-1000 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible
                ? "opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0"
                : "opacity-0 translate-x-16 -translate-y-6 scale-95 rotate-3"
              }`}
            style={{
              transform: isVisible ? `translateY(${-scrollOffset * 0.05}px)` : undefined,
            }}
          >
            <PhoneMockup slide={activeSlide} side="right" />
          </div>

          {/* Dedicated Mobile / Tablet Showcase (< lg) */}
          <div
            className={`lg:hidden flex flex-col items-center gap-4 pt-2 transition-all duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
              }`}
          >
            {/* Mobile Screen Switcher Pill: Live Call vs Encrypted Chat */}
            <div className="inline-flex items-center p-1 rounded-full bg-white/80 border border-[#9B203B]/20 shadow-xs">
              <button
                onClick={() => setMobilePhoneView("left")}
                className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${mobilePhoneView === "left"
                  ? "bg-[#7A1830] text-white shadow-xs"
                  : "text-[#6B535A]"
                  }`}
              >
                Live Video / Voice
              </button>
              <button
                onClick={() => setMobilePhoneView("right")}
                className={`px-4 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${mobilePhoneView === "right"
                  ? "bg-[#7A1830] text-white shadow-xs"
                  : "text-[#6B535A]"
                  }`}
              >
                Encrypted Chat
              </button>
            </div>

            {/* Flat Centered Mobile Phone Preview */}
            <div className="relative flex justify-center w-full">
              <PhoneMockup slide={activeSlide} side={mobilePhoneView} flat />
            </div>
          </div>
        </div>

        {/* Bottom Micro-Specs Bar */}
        <div className="pt-4 lg:pt-1 pb-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] sm:text-xs font-medium text-[#6B535A] shrink-0">
          <span>1080p HD Video</span>
          <span className="text-[#9B203B]/40">/</span>
          <span>Sub-150ms Latency</span>
          <span className="text-[#9B203B]/40">/</span>
          <span>AES-256 Vault</span>
        </div>
      </div>
    </section>
  );
}
