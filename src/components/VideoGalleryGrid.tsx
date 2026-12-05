"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, Film, Maximize2 } from "lucide-react";
import { VIDEO_SHOWCASE, type VideoMediaItem } from "@/data/media";

function VideoCard({ video }: { video: VideoMediaItem }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el) return;

    if (!hasStarted) {
      setHasStarted(true);
      el.muted = isMuted;
    }

    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        el.muted = true;
        setIsMuted(true);
        await el.play().catch(() => undefined);
        setIsPlaying(!el.paused);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const openFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => undefined);
    }
  };

  return (
    <article className="soft-card-shadow flex flex-col overflow-hidden rounded-[2rem] border border-sky-200/80 bg-white">
      <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-indigo-950">
        {!hasStarted && video.posterImage && (
          <Image
            src={video.posterImage}
            alt={video.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover opacity-90"
          />
        )}

        <video
          ref={videoRef}
          src={`${video.src}#t=0.5`}
          preload="metadata"
          muted={isMuted}
          playsInline
          controls={hasStarted}
          onPlay={() => {
            setHasStarted(true);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className={`h-full w-full ${
            video.orientation === "landscape" ? "object-contain" : "object-cover"
          } ${!hasStarted && video.posterImage ? "opacity-0" : "opacity-100"}`}
        />

        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Play ${video.title}`}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-indigo-950/30 transition hover:bg-indigo-950/40"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-pink-600 shadow-xl transition duration-300 group-hover:scale-110">
              <Play className="ml-1 h-7 w-7 fill-pink-600" />
            </span>
            <span className="rounded-full bg-indigo-950/80 px-3.5 py-1 text-xs font-extrabold text-white backdrop-blur-sm">
              Watch Video · {video.duration}
            </span>
          </button>
        )}

        {/* Category Badge */}
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-indigo-950 shadow-sm">
          <Film className="h-3.5 w-3.5 text-pink-600" />
          <span>{video.category}</span>
        </div>

        {/* Custom Playback Controls */}
        {hasStarted && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-indigo-950 shadow-md hover:bg-white"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-indigo-950 shadow-md hover:bg-white"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={openFullscreen}
              aria-label="Fullscreen video"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-indigo-950 shadow-md hover:bg-white"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
            {video.category}
          </span>
          <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-extrabold text-sky-900">
            {video.duration}
          </span>
        </div>
        <h3 className="mt-1.5 font-[family-name:var(--font-fredoka)] text-xl font-bold text-indigo-950">
          {video.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {video.description}
        </p>
      </div>
    </article>
  );
}

export function VideoGalleryGrid({ limit }: { limit?: number }) {
  const items = limit ? VIDEO_SHOWCASE.slice(0, limit) : VIDEO_SHOWCASE;
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
