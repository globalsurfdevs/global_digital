"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { Maximize2, X } from "lucide-react";

type Props = { src: string; alt: string; title: string; caption?: string };

/** Enlarging further than this only makes a small screenshot blurry. */
const MAX_ENLARGEMENT = 1.5;

/** An image in a card that opens at a readable size. The nearest `relative` parent is the click area. */
export default function ImagePopup({ src, alt, title, caption }: Props) {
  const [imageWidth, setImageWidth] = useState<number>();

  return (
    <Dialog.Root>
      <div className="relative aspect-[789/438] overflow-hidden rounded-[10px] bg-[#dfdfdf]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 30vw, 95vw"
          className="object-contain"
        />
      </div>
      <Dialog.Trigger
        aria-label={`Enlarge screenshot: ${title}`}
        className="absolute inset-0 z-[1] cursor-zoom-in rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
      >
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/70 text-white transition-colors duration-300 group-hover:bg-primary">
          <Maximize2 aria-hidden="true" className="size-4" />
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        {/* Above the site header. */}
        <Dialog.Overlay className="fixed inset-0 z-[100000] bg-black/80 duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-reduce:!animate-none" />
        <Dialog.Content
          {...(!caption && { "aria-describedby": undefined })}
          className="fnt-lexend fixed left-1/2 top-1/2 z-[100000] flex max-h-[90dvh] w-max max-w-[94vw] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[10px] bg-white shadow-2xl duration-200 focus:outline-none data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 motion-reduce:!animate-none xl:max-w-[1200px]"
        >
          <div className="flex items-center justify-between gap-4 border-b border-black/10 py-3 pl-4 pr-3 md:pl-6">
            <Dialog.Title className="text-base leading-[1.35] text-black md:text-lg">“{title}”</Dialog.Title>
            <Dialog.Close
              aria-label="Close"
              className="grid size-10 shrink-0 place-items-center rounded-full text-black transition-colors hover:bg-primary hover:text-white"
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>
          {/* On phones the image stays wider than the screen, so its text is readable by swiping. */}
          <div tabIndex={0} role="group" aria-label="Screenshot" className="min-h-0 overflow-auto overscroll-contain bg-[#dfdfdf] focus:outline-none">
            <Image
              src={src}
              alt={alt}
              width={1600}
              height={900}
              unoptimized
              onLoad={({ currentTarget }) => setImageWidth(currentTarget.naturalWidth * MAX_ENLARGEMENT)}
              style={{ width: imageWidth }}
              className="mx-auto h-auto max-w-[850px] md:max-w-full"
            />
          </div>
          {caption && (
            <Dialog.Description className="w-0 min-w-full border-t border-black/10 px-4 py-3 text-sm leading-[1.5] text-gray1 md:px-6 md:text-base">
              {caption}
            </Dialog.Description>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
