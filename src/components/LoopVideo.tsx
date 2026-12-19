import { useEffect, useRef, useState } from 'react';

interface LoopVideoProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
  /** Called when the clip reaches `maxSeconds` or ends (used by the hero reel). */
  onDone?: () => void;
  maxSeconds?: number;
  loop?: boolean;
}

/**
 * Muted, looping preview that only plays while it is on screen.
 * Falls back to the poster when the visitor prefers reduced motion.
 */
export default function LoopVideo({ src, poster, label, className, onDone, maxSeconds, loop = true }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced, src]);

  if (reduced) {
    return <img className={className} src={poster} alt={label} loading="lazy" decoding="async" />;
  }

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      playsInline
      loop={loop && !onDone}
      preload="metadata"
      aria-label={label}
      onEnded={onDone}
      onTimeUpdate={maxSeconds && onDone ? (event) => {
        if (event.currentTarget.currentTime >= maxSeconds) onDone();
      } : undefined}
    >
      <source src={src.replace(/\.mp4$/, '.webm')} type="video/webm" />
      <source src={src} type="video/mp4" />
    </video>
  );
}
