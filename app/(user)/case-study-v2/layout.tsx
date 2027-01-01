import type { Metadata } from "next";

/** An older design kept for reference, so it stays out of search results. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
