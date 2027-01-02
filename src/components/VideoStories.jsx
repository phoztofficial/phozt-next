"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });

// PASTE YOUR VIDEO LINKS HERE (YouTube, Vimeo or a .mp4 file)
const VIDEOS = [
  { title: "Destination Weddings", image: "/1.jpg", video: "" },
  { title: "Wedding Celebrations", image: "/2.jpg", video: "" },
  { title: "Traditional Weddings", image: "/3.jpeg", video: "" },
  { title: "Bridal Portraits", image: "/4.jpeg", video: "" },
];

// Turns a normal YouTube or Vimeo link into a player link
const getEmbedUrl = (url) => {
  const youtube = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/
  );
  if (youtube) {
    return `https://www.youtube.com/embed/${youtube[1]}?autoplay=1&rel=0`;
  }

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) {
    return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  }

  return null;
};

const VideoStories = () => {
  const [active, setActive] = useState(null);

  // Close with Escape and stop background scrolling
  useEffect(() => {
    if (!active) return;

    const onKey = (e) => e.key === "Escape" && setActive(null);
    const overflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const embedUrl = active ? getEmbedUrl(active.video) : null;

  return (
    <section className="bg-[#E5DCC9] px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8843F]">
          Beyond the still frame
        </p>
        <h2
          className={`${playfair.className} mt-4 text-4xl text-[#161412] sm:text-6xl`}
        >
          Feel the day again.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#5f584c]">
          Wedding films bring voices, movement, music and emotion together — so
          the memories feel close, even years later.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 lg:grid-cols-4">
        {VIDEOS.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => item.video && setActive(item)}
            aria-label={`Play ${item.title}`}
            className="group relative aspect-[3/4] overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />

            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 text-white transition group-hover:bg-white group-hover:text-black">
              <Play size={13} fill="currentColor" />
            </span>

            <span
              className={`${playfair.className} absolute bottom-4 left-4 right-4 text-base text-white sm:text-xl`}
            >
              {item.title}
            </span>
          </button>
        ))}
      </div>

      {/* VIDEO POPUP */}
      {active && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            aria-label="Close video"
            className="absolute right-4 top-4 text-white"
          >
            <X size={28} />
          </button>

          <div
            className="aspect-video w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={active.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <video
                src={active.video}
                controls
                autoPlay
                playsInline
                className="h-full w-full"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoStories;