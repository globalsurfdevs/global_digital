"use client";

import ScrollReveal from "../animations/ScrollReveal";
import SectionTitle from "../common/SectionTitle";
import { useEffect, useRef, useState } from "react";
import LetsConnect from "../common/LetsConnect";
import { caseStudyMainData } from "./data";

export default function ProjectCTA({
  data = caseStudyMainData.projectCTA,
}: {
  data?: typeof caseStudyMainData.projectCTA;
}) {
  const { title, highlight, description, buttonText } = data;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <section className="border-b border-white/20 bg-black py-120 text-white">
      <ScrollReveal className="container">
        <SectionTitle
          title={
            <>
              {title} <span className="block text-primary">{highlight}</span>
            </>
          }
        />
        <p className="text-18 mt-2 leading-[1.45] text-white/65">{description}</p>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="text-30 mt-8 rounded-full border border-primary px-6 3xl:pl-[38px] 3xl:pr-[37px] py-3 uppercase transition-colors duration-300 hover:bg-primary focus-visible:outline-offset-4 lg:mt-10 lg:px-12"
        >
          {buttonText}
        </button>
      </ScrollReveal>
      <dialog
        ref={dialog}
        aria-label="Let’s connect"
        onClose={() => setOpen(false)}
        className="m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto bg-white p-0 text-black"
      >
        {open && <LetsConnect onClose={() => dialog.current?.close()} />}
      </dialog>
    </section>
  );
}
