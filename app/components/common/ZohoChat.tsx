"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

// Add any path you want the chat widget hidden on.
const EXCLUDED_PATHS = ["/digital-growth-landing-page","/growth-partnership","/chatgpt-ads-landing","/growth-thank-you","/chatgpt-ads-thank-you"];

/**
 * Zoho's loader adds two scripts with id="zsiqscript". Its code looks that id up, so the
 * working one keeps it; the "nomodule" fallback never runs and only duplicates the id.
 */
function removeDuplicateId() {
  document
    .querySelectorAll('script#zsiqscript[type="nomodule"]')
    .forEach((script) => script.removeAttribute("id"));
}

/**
 * A PixelBot trigger in Zoho opens the chat by itself shortly after arrival. On a small
 * screen that covers the page, so there the chat only opens when the visitor taps it.
 */
function keepClosedOnMobile() {
  let tapped = false;
  let wasOpen = false;

  document.addEventListener(
    "click",
    ({ target }) => {
      if (!(target instanceof Element) || target.closest("#zs-tip-close")) return;
      if (target.closest("#zsiq_float, #zs-fl-tip")) tapped = true;
    },
    true,
  );

  const watch = (chat: HTMLElement) => {
    const check = () => {
      const isOpen = chat.classList.contains("chat-iframe-open");
      if (isOpen === wasOpen) return;
      wasOpen = isOpen;
      // Zoho marks phones with "mobile"; the width covers other narrow windows.
      const small =
        chat.classList.contains("mobile") || window.matchMedia("(max-width: 767px)").matches;
      if (isOpen && !tapped && small) (window as any).$zoho.salesiq.floatwindow.minimize();
      // After the visitor closes the chat, it needs a new tap to open again.
      if (!isOpen) tapped = false;
    };
    new MutationObserver(check).observe(chat, { attributes: true, attributeFilter: ["class"] });
    check();
  };

  // Zoho's "ready" callbacks run before the chat is on the page, so wait for the element.
  const find = () => {
    const chat = document.getElementById("zsiq_chat_wrap");
    if (!chat) return;
    added.disconnect();
    watch(chat);
  };
  const added = new MutationObserver(find);
  added.observe(document.body, { childList: true, subtree: true });
  find();
}

export default function ZohoChat() {
  const pathname = usePathname();

  const isExcluded = EXCLUDED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  if (isExcluded) return null;

  return (
    <>
      <Script
        id="zoho-salesiq"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.$zoho=window.$zoho || {};
            $zoho.salesiq = $zoho.salesiq || {
              ready: function() {}
            };
          `,
        }}
      />

      <Script
        id="zoho-salesiq-loader"
        strategy="lazyOnload"
        src="https://salesiq.zohopublic.com/widget?wc=siqd36091b63288ec869166f3cf467a881309d2a521f748c31baf5dcb110565240345bcd627f6be5997ac154cc2af1056c5"
        defer
        onLoad={() => {
          removeDuplicateId();
          keepClosedOnMobile();
        }}
      ></Script>
    </>
  );
}