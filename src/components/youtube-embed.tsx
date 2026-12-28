"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { site } from "@/lib/site";

export interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  description: string;
  uploadDate: string;
  durationIso: string;
  heading?: string;
}

export function YouTubeEmbed({
  videoId,
  title,
  description,
  uploadDate,
  durationIso,
  heading,
}: YouTubeEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`],
    uploadDate,
    duration: durationIso,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {heading && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-[#0A2E25] sm:text-xl">{heading}</h2>
          <span className="text-[11px] font-semibold text-slate-500">Zero-cookie player · CC available</span>
        </div>
      )}

      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0A2E25]">
        {loaded ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Play video: ${title}`}
            className="group relative flex h-full w-full items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inline-flex size-16 items-center justify-center rounded-full bg-[#E8B931] text-[#0A2E25] shadow-xl transition-transform group-hover:scale-105">
              <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <p className="text-xs leading-relaxed text-slate-600">
        {description}{" "}
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-[#0F4C3A] underline underline-offset-4"
        >
          Watch on YouTube ↗
        </a>
      </p>
    </section>
  );
}
