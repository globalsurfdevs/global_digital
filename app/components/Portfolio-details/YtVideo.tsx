"use client";

import React, { useState } from "react";
import Image from "next/image";

type Props = {
  inline?: boolean;
  playIcon?: React.ReactNode;
  overlayColor?: string;
  data?: {
    portfolio?: {
      video?: string;
      videoTitle?: string;
      videoThumbnail?: string;
    };
  } | null;
  video?: string;
  videoId?: string;
  title?: string;
  thumbnail?: string;
  /** Falls back to the title. */
  thumbnailAlt?: string;
  className?: string;
};

// Same clean logic from GuidedVision
function extractYouTubeId(input?: string): string | null {
  if (!input) return null;
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = input.match(regExp);
  return match ? match[1] : null;
}

const getEmbedUrl = (url?: string) => {
  const id = extractYouTubeId(url);
  return id
    ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&controls=1&modestbranding=1&rel=0&fs=1`
    : "";
};

export default function YtVideo({
  inline = false,
  playIcon,
  overlayColor,
  data,
  video,
  videoId,
  title,
  thumbnail,
  thumbnailAlt,
}: Props) {
  const [playing, setPlaying] = useState(false);

  // 🎯 Pick data from API or direct props
  const videoUrl = video ?? videoId ?? data?.portfolio?.video ?? "";
  const heading = title ?? data?.portfolio?.videoTitle ?? "Testimonials";
  const thumb =
    thumbnail ??
    data?.portfolio?.videoThumbnail ??
    `https://i.ytimg.com/vi/${extractYouTubeId(videoUrl)}/maxresdefault.jpg`;

  const embedUrl = getEmbedUrl(videoUrl);
  const localVideo = videoUrl.startsWith("/") && /\.(mp4|webm)$/i.test(videoUrl);
  if (!embedUrl && !localVideo) return null;

  return (
    <>
      <div className={inline ? "absolute inset-0" : "container mx-auto mb-12 lg:mb-[150px]"}>
        {!inline && <h2 className="title-65 mb-3 lg:mb-[30px]">{heading}</h2>}

        <div className="">
          <div className={inline ? "absolute inset-0" : "relative mb-12 aspect-video h-[220px] w-full overflow-hidden md:h-[350px] lg:mb-0 lg:h-[450px] xl:h-[800px]"}>
            {/* <div className="relative w-full aspect-video bg-gray-100"> */}
            {!playing ? (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play video"
                className="group absolute inset-0 flex items-center justify-center"
              >
                <Image
                  fill
                  unoptimized
                  src={thumb}
                  alt={thumbnailAlt || heading}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />

                {overlayColor && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ backgroundColor: overlayColor }}
                  />
                )}

                <span className="absolute z-10 flex items-center justify-center">
                  <span className={inline ? "grid size-14 place-items-center rounded-full bg-white text-black xl:size-[88px]" : "flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md"}>
                    {playIcon ?? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className={inline ? "size-6" : "h-10 w-10 text-white"}
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </span>
                </span>
              </button>
            ) : localVideo ? (
              <video className="absolute inset-0 h-full w-full bg-black" src={videoUrl} aria-label={heading} autoPlay playsInline controls />
            ) : (
              <iframe
                title={heading}
                src={embedUrl}
                allow="autoplay; fullscreen"
                className="absolute inset-0 h-full w-full "
                frameBorder={0}
                allowFullScreen
              />
            )}
            {/* </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
