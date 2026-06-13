"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";

const featured = projects.filter((p) => p.featured);

const getMediaSrc = (p: (typeof featured)[number]) =>
  p.images?.[0] ?? p.videos?.[0] ?? null;

export default function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const [mediaIndex, setMediaIndex] = useState(0);
  const touchStartX = useRef(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]); // for inactive slides
  const videoRefsActive = useRef<(HTMLVideoElement | null)[]>([]); // for active slide
  const imageTimerRef = useRef<NodeJS.Timeout | null>(null);
  const total = featured.length;

  const project = featured[current];
  const allMedia = [...(project.images ?? []), ...(project.videos ?? [])];

  const goTo = useCallback(
    (index: number) => {
      if (index === current || fading) return;
      setFading(true);
      setTimeout(() => {
        setCurrent(index);
        setFading(false);
      }, 350);
    },
    [current, fading]
  );

  // When project changes, reset media index and clean up timers / video ended handlers
  useEffect(() => {
    setMediaIndex(0);
    videoRefsActive.current = [];
    if (imageTimerRef.current) {
      clearTimeout(imageTimerRef.current);
      imageTimerRef.current = null;
    }
  }, [current]);

  // Handle auto‑cycling for the active project
  useEffect(() => {
    // clear any existing timer
    if (imageTimerRef.current) {
      clearTimeout(imageTimerRef.current);
      imageTimerRef.current = null;
    }

    if (allMedia.length === 0) return;

    const currentSrc = allMedia[mediaIndex];
    const isVid = currentSrc.match(/\.(mp4|webm|ogg)$/i);

    if (isVid) {
      // Wait for the video to end to advance
      const videoEl = videoRefsActive.current[mediaIndex];
      if (videoEl) {
        const handleEnded = () => {
          setMediaIndex((prev) => (prev + 1) % allMedia.length);
        };
        videoEl.addEventListener("ended", handleEnded);
        // Ensure video plays (it might be paused initially)
        videoEl.play().catch(() => {});
        return () => {
          videoEl.removeEventListener("ended", handleEnded);
        };
      }
    } else {
      // For images, set a 4‑second timer to advance
      imageTimerRef.current = setTimeout(() => {
        setMediaIndex((prev) => (prev + 1) % allMedia.length);
      }, 3000);
      return () => {
        if (imageTimerRef.current) {
          clearTimeout(imageTimerRef.current);
          imageTimerRef.current = null;
        }
      };
    }
  }, [mediaIndex, current, allMedia]);

  // Pause/play videos for inactive slides (unchanged)
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === current) {
        v.pause();
      } else {
        v.pause();
        v.currentTime = 0;
      }
    });
  }, [current]);

  // Control playback for active slide videos (ensure only current one plays)
  useEffect(() => {
    videoRefsActive.current.forEach((v, idx) => {
      if (!v) return;
      const isVid = allMedia[idx]?.match(/\.(mp4|webm|ogg)$/i);
      if (idx === mediaIndex && isVid) {
        v.play().catch(() => {});
      } else {
        v.pause();
        v.currentTime = 0;
      }
    });
  }, [mediaIndex, current, allMedia]);

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goTo(Math.max(0, current - 1));
      if (e.key === "ArrowRight") goTo(Math.min(total - 1, current + 1));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [current, goTo, total]);

  return (
    <section
      id="projects"
      className="relative max-w-7xl h-[85svh] mx-auto mb-32 rounded-4xl overflow-hidden"
      aria-label="Projects showcase"
    >
      {/* Background media layer */}
      {featured.map((p, i) => {
        if (i !== current) {
          const src = getMediaSrc(p);
          const isVideo = src?.match(/\.(mp4|webm|ogg)$/i);
          return (
            <div
              key={p.id}
              aria-hidden={true}
              className="absolute inset-0 transition-opacity duration-500"
              style={{ opacity: i === current && !fading ? 1 : 0, zIndex: 0 }}
            >
              {src && !isVideo && (
                <img src={src} alt="" className="w-full h-full object-cover object-center" />
              )}
              {src && isVideo && (
                <video
                  ref={(el) => { videoRefs.current[i] = el; }}
                  src={src}
                  className="w-full h-full object-cover object-center"
                  muted
                  loop
                  playsInline
                  preload="none"
                />
              )}
              {!src && <div className="w-full h-full bg-(--color-bg-alt)" />}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.35) 55%, rgba(10,10,10,0.15) 100%)",
                }}
              />
            </div>
          );
        }

        // Active slide
        return (
          <div
            key={p.id}
            aria-hidden={false}
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: i === current && !fading ? 1 : 0, zIndex: 0 }}
          >
            {allMedia.length > 0 ? (
              allMedia.map((src, idx) => {
                const isVid = src.match(/\.(mp4|webm|ogg)$/i);
                return (
                  <div
                    key={src}
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{ opacity: idx === mediaIndex ? 1 : 0 }}
                  >
                    {!isVid && (
                      <img src={src} alt="" className="w-full h-full object-cover object-center" />
                    )}
                    {isVid && (
                      <video
                        ref={(el) => {
                          videoRefsActive.current[idx] = el;
                        }}
                        src={src}
                        className="w-full h-full object-cover object-center"
                        muted
                        // No loop — video will end and trigger the next media
                        playsInline
                        preload="none"
                      />
                    )}
                  </div>
                );
              })
            ) : (
              <div className="w-full h-full bg-(--color-bg-alt)" />
            )}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.35) 55%, rgba(10,10,10,0.15) 100%)",
              }}
            />
          </div>
        );
      })}

      {/* Project info — bottom left */}
      <div
        className="absolute bottom-16 left-6 md:left-16 z-10 max-w-xl"
        style={{
          opacity: fading ? 0 : 1,
          transform: fading ? "translateY(8px)" : "translateY(0)",
          transition: "opacity 0.35s ease, transform 0.35s ease",
        }}
      >
        <p
          className="text-xs tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-accent)", fontFamily: "monospace" }}
        >
          {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <h2
          className="font-bold leading-none mb-2"
          style={{
            fontSize: "clamp(2.25rem, 7vw, 5rem)",
            fontFamily: "var(--font-serif)",
            color: "#fff",
          }}
        >
          {project.title}
        </h2>
        {(project.role || project.period) && (
          <p className="text-sm text-white/60 mb-3">
            {project.role}
            {project.role && project.period && " · "}
            {project.period}
          </p>
        )}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-sm border"
              style={{
                borderColor: "var(--color-accent-dark)",
                color: "var(--color-accent)",
                fontFamily: "monospace",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3 flex-wrap">
          <Link
            href={project.href}
            className="text-sm px-4 py-2 border font-medium transition-colors hover:bg-(--color-accent) hover:text-black hover:border-(--color-accent) focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ borderColor: "var(--color-accent)", color: "var(--color-accent)" }}
          >
            View project
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 border border-white/30 text-white/70 transition-colors hover:border-white hover:text-white"
            >
              Live ↗
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 border border-white/30 text-white/70 transition-colors hover:border-white hover:text-white"
            >
              Repo ↗
            </a>
          )}
        </div>
      </div>

      {/* Arrow nav */}
      <button
        onClick={() => goTo(current - 1)}
        disabled={current === 0}
        aria-label="Previous project"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-white/30 text-white/60 rounded-full transition-all hover:bg-white/20 hover:text-white hover:scale-110 disabled:opacity-0 disabled:pointer-events-none"
      >
        ←
      </button>
      <button
        onClick={() => goTo(current + 1)}
        disabled={current === total - 1}
        aria-label="Next project"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-white/30 text-white/60 rounded-full transition-all hover:bg-white/20 hover:text-white hover:scale-110 disabled:opacity-0 disabled:pointer-events-none"
      >
        →
      </button>

      {/* Dot nav */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex gap-2"
        role="tablist"
        aria-label="Project navigation"
      >
        {featured.map((p, i) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to ${p.title}`}
            onClick={() => goTo(i)}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === current ? "2rem" : "0.375rem",
              background: i === current ? "var(--color-accent)" : "rgba(255,255,255,0.35)",
            }}
          />
        ))}
      </div>

      {/* Touch swipe */}
      <div
        className="absolute inset-0 z-5"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 50) {
            if (dx < 0) goTo(Math.min(total - 1, current + 1));
            else goTo(Math.max(0, current - 1));
          }
        }}
        aria-hidden
      />

      <h2 className="sr-only">Projects</h2>
    </section>
  );
}