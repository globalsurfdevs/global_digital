"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

type Props = {
  /** Field name submitted with the form. */
  name: string;
  label: string;
  placeholder: string;
  options: string[];
};

/** Required dropdown for the site's underlined forms, submitted like a native select. */
export default function FormSelect({ name, label, placeholder, options }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [value, setValue] = useState("");
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const show = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const choose = (option: string) => {
    setValue(option);
    setInvalid(false);
    setOpen(false);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const { key } = event;
    if (key === "Tab") return setOpen(false);
    if (key === "Escape") {
      if (open) event.preventDefault();
      return setOpen(false);
    }
    const now = Date.now();
    const typing = typed.current.text !== "" && now - typed.current.at < 600;
    if (key === "Enter" || (key === " " && !typing)) {
      event.preventDefault();
      return open ? choose(options[active]) : show();
    }
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };
    if (key in moves) {
      event.preventDefault();
      return open ? setActive(moves[key]) : show();
    }
    // Typing jumps to the first matching option, as in a native select.
    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      typed.current = { text: (typing ? typed.current.text : "") + key.toLowerCase(), at: now };
      const match = options.findIndex((option) => option.toLowerCase().startsWith(typed.current.text));
      if (!open) show();
      if (match >= 0) setActive(match);
    }
  };

  return (
    <div ref={root} className="relative">
      <label
        id={`${id}-label`}
        htmlFor={`${id}-button`}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>
      <button
        ref={button}
        id={`${id}-button`}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-button`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        aria-required
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`flex w-full items-center justify-between gap-3 border-b pb-3 pt-2 text-left text-base transition-colors focus:outline-none focus-visible:border-primary ${
          open ? "border-primary" : "border-gray-300"
        } ${value ? "text-black" : "text-[#0000004d]"}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          aria-hidden="true"
          className={`size-5 shrink-0 transition-transform duration-200 ${open ? "rotate-180 text-primary" : "text-gray1"}`}
        />
      </button>
      {/* Carries the value and lets the browser block an empty submit. */}
      <input
        name={name}
        value={value}
        onChange={() => {}}
        required
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="sr-only"
        onInvalid={(event) => {
          event.preventDefault();
          setInvalid(true);
          if (event.currentTarget.form?.querySelector("input:invalid, textarea:invalid") === event.currentTarget) {
            button.current?.focus();
          }
        }}
      />
      {open && (
        <ul
          ref={list}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute left-0 top-full z-50 mt-2 max-h-[250px] w-full overflow-y-auto [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#C9CBD5] [&::-webkit-scrollbar-track]:my-3 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1 rounded-2xl border border-[#E5E5E5] bg-white py-2 shadow-lg"
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${id}-${index}`}
              role="option"
              aria-selected={option === value}
              onPointerMove={() => setActive(index)}
              // Keeps focus on the button, so the keyboard still works after a click.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(option)}
              className={`flex cursor-pointer items-center justify-between gap-3 px-5 py-2.5 text-base leading-[1.5] transition-colors ${
                index === active ? "bg-dgray" : ""
              } ${option === value ? "font-medium text-primary" : "text-black"}`}
            >
              {option}
              {option === value && <Check aria-hidden="true" className="size-4 shrink-0" />}
            </li>
          ))}
        </ul>
      )}
      {invalid && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-500">
          Please select an option.
        </p>
      )}
    </div>
  );
}
