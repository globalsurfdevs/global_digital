"use client";

import { useState } from "react";
import Image from "next/image";
import YtVideo from "../../Portfolio-details/YtVideo";

type Props = { video: string; title: string; thumbnail?: string; thumbnailAlt: string };

/** Plays YouTube links through the shared player, and any other URL (such as a Dropbox upload) directly. */
export default function CaseStudyVideo({ video, title, thumbnail, thumbnailAlt }: Props) {
  const [playing, setPlaying] = useState(false);
  const playIcon = (
    <Image src="/images/case-studies/vdo-play-icon.svg" alt="" width={14} height={15} />
  );

  if (/youtu\.?be/.test(video)) {
    return (
      <YtVideo
        inline
        video={video}
        title={title}
        thumbnail={thumbnail || undefined}
        thumbnailAlt={thumbnailAlt}
        overlayColor="#00000099"
        playIcon={playIcon}
      />
    );
  }

  if (playing) {
    return (
      <video
        className="absolute inset-0 h-full w-full bg-black"
        src={video}
        aria-label={title}
        autoPlay
        playsInline
        controls
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Play video"
      className="group absolute inset-0 flex items-center justify-center"
    >
      {thumbnail && (
        <Image
          fill
          unoptimized
          src={thumbnail}
          alt={thumbnailAlt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      )}
      <span aria-hidden="true" className="absolute inset-0 bg-[#00000099]" />
      <span className="absolute z-10 grid size-14 place-items-center rounded-full bg-white text-black xl:size-[88px]">
        {playIcon}
      </span>
    </button>
  );
}
