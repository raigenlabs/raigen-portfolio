import { useEffect, useRef, useState } from "react";

const SKY_VIDEO =
  "https://project-images-pi.vercel.app/videos/Animate_image_into_looping_video_abdb8fac_1080p.mp4";

interface SkyVideoBackgroundProps {
  poster?: string;
  overlayClassName?: string;
  className?: string;
}

export function SkyVideoBackground({
  poster = "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&w=1600&q=80",
  overlayClassName = "bg-[rgba(15,39,66,0.40)]",
  className = "",
}: SkyVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreference = () => {
      setReduceMotion(media.matches);
    };

    updatePreference();
    media.addEventListener("change", updatePreference);

    return () => {
      media.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduceMotion) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setVideoLoaded(true);
        })
        .catch(() => {
          // Keep poster visible if autoplay is blocked
        });
    }
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 z-0 overflow-hidden select-none pointer-events-none ${className}`}
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(31, 74, 117, 0.45) 0%, rgba(15, 39, 66, 0.65) 100%), url("${poster}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {!reduceMotion && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={poster}
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={SKY_VIDEO} type="video/mp4" />
        </video>
      )}

      {/* Subtle atmospheric overlay for maximum text contrast */}
      <div className={`absolute inset-0 ${overlayClassName}`} />
      
      {/* Light top gradient blend */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-sky-950/20 to-transparent pointer-events-none" />
      {/* Subtle bottom gradient blend */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-sky-950/40 to-transparent pointer-events-none" />
    </div>
  );
}
