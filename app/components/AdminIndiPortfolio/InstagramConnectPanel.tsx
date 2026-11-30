"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import Label from "../Label/Label";
import {
  DEFAULT_POST_COUNT,
  type InstagramPost,
} from "@/app/lib/integrations/instagram/instagram";

type Action =
  | "token"
  | "username"
  | "disconnect"
  | "picker"
  | "refresh"
  | "save"
  | "latest";

const Spinner = () => (
  <span
    aria-hidden="true"
    className="inline-block h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
  />
);

// Swaps a button's text for a spinner and a "working" label while it runs.
const BusyLabel = ({
  active,
  children,
  working,
}: {
  active: boolean;
  children: React.ReactNode;
  working: string;
}) =>
  active ? (
    <span className="inline-flex items-center justify-center gap-2" role="status">
      <Spinner />
      {working}
    </span>
  ) : (
    <>{children}</>
  );

type Connection = {
  username?: string;
  /** Set when posts are read from the client's public account by username. */
  discoveryUsername?: string;
  tokenExpiresAt?: string;
  selectedPostIds?: string[];
} | null;

const InstagramConnectPanel = ({ portfolioId }: { portfolioId: string }) => {
  const [connection, setConnection] = useState<Connection>(null);
  const [token, setToken] = useState("");
  const [igUserId, setIgUserId] = useState("");
  const [clientUsername, setClientUsername] = useState("");
  // Which button is working, so only that one shows a spinner. Every button is
  // disabled meanwhile, so two requests never overlap.
  const [action, setAction] = useState<Action | null>(null);
  const busy = action !== null;
  const [statusLoading, setStatusLoading] = useState(true);

  // Post picker state. `selected` keeps click order, which is display order.
  const [picking, setPicking] = useState(false);
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  const endpoint = `/api/instagram/connection?portfolioId=${portfolioId}`;

  const loadStatus = useCallback(async () => {
    try {
      const res = await fetch(endpoint);
      if (res.ok) setConnection((await res.json()).connection);
    } finally {
      setStatusLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const connect = async () => {
    setAction("token");
    try {
      const res = await fetch("/api/instagram/connection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolioId, accessToken: token, igUserId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Connection failed");
      toast.success(`Connected @${json.username}`);
      setToken("");
      setIgUserId("");
      await loadStatus();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Connection failed");
    } finally {
      setAction(null);
    }
  };

  // Reads the client's public posts with the agency account; the client does
  // nothing. Needs a public Business or Creator account.
  const connectByUsername = async () => {
    setAction("username");
    try {
      const res = await fetch("/api/instagram/connection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolioId, username: clientUsername }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Connection failed");
      toast.success(`Showing public posts of @${json.username}`);
      setClientUsername("");
      await loadStatus();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Connection failed");
    } finally {
      setAction(null);
    }
  };

  const disconnect = async () => {
    setAction("disconnect");
    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Instagram disconnected");
      setConnection(null);
      setPicking(false);
    } catch {
      toast.error("Could not disconnect Instagram");
    } finally {
      setAction(null);
    }
  };

  const openPicker = async (as: Action = "picker") => {
    setAction(as);
    try {
      const res = await fetch(`/api/instagram/posts?portfolioId=${portfolioId}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not load posts");
      const loaded: InstagramPost[] = json.posts;
      setPosts(loaded);
      // Keep only earlier picks that are still in the newest posts. With no
      // picks saved the site shows the latest posts, so mark exactly those.
      const available = new Set(loaded.map((post) => post.id));
      const saved = (connection?.selectedPostIds ?? []).filter((id) =>
        available.has(id),
      );
      setSelected(
        saved.length > 0
          ? saved
          : loaded.slice(0, DEFAULT_POST_COUNT).map((post) => post.id),
      );
      setPicking(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load posts");
    } finally {
      setAction(null);
    }
  };

  // Clears the 1-hour cache so newly published posts show up right away.
  const refreshFromInstagram = async () => {
    setAction("refresh");
    try {
      const res = await fetch("/api/instagram/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolioId }),
      });
      if (!res.ok) throw new Error();
      toast.success("Refreshed from Instagram");
    } catch {
      toast.error("Could not refresh from Instagram");
      setAction(null);
      return;
    }
    // Keep the spinner on Refresh while the open picker reloads.
    if (picking) await openPicker("refresh");
    else setAction(null);
  };

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const saveSelection = async (ids: string[]) => {
    setAction(ids.length > 0 ? "save" : "latest");
    try {
      const res = await fetch("/api/instagram/connection", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolioId, selectedPostIds: ids }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not save");
      toast.success(
        ids.length > 0
          ? "Selection saved"
          : "Showing the latest posts",
      );
      setPicking(false);
      await loadStatus();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save");
    } finally {
      setAction(null);
    }
  };

  const pickedCount = connection?.selectedPostIds?.length ?? 0;

  return (
    <div className="mb-6 rounded-lg border border-gray-300 p-4">
      <Label content="Instagram feed" />
      {statusLoading ? (
        <p
          role="status"
          className="mt-2 flex items-center gap-2 text-sm text-gray-600"
        >
          <Spinner />
          Loading Instagram settings…
        </p>
      ) : connection ? (
        <div className="mt-2 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-black">
              {connection.discoveryUsername
                ? "Showing the public posts of "
                : "Connected to "}
              <strong>@{connection.username}</strong>.{" "}
              {pickedCount > 0
                ? `Showing ${pickedCount} hand-picked post${pickedCount === 1 ? "" : "s"}`
                : "Showing the latest posts"}
              {connection.tokenExpiresAt &&
                ` (token valid until ${new Date(connection.tokenExpiresAt).toLocaleDateString()})`}
              .
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={refreshFromInstagram}
                disabled={busy}
                className="inline-flex items-center justify-center rounded-md border border-gray-400 px-3 py-1 text-sm text-black disabled:opacity-50"
              >
                <BusyLabel active={action === "refresh"} working="Refreshing…">
                  Refresh from Instagram
                </BusyLabel>
              </button>
              <button
                type="button"
                onClick={() => openPicker()}
                disabled={busy}
                className="inline-flex items-center justify-center rounded-md border border-gray-400 px-3 py-1 text-sm text-black disabled:opacity-50"
              >
                <BusyLabel active={action === "picker"} working="Loading posts…">
                  Choose posts
                </BusyLabel>
              </button>
              <button
                type="button"
                onClick={disconnect}
                disabled={busy}
                className="inline-flex items-center justify-center rounded-md border border-red-500 px-3 py-1 text-sm text-red-500 disabled:opacity-50"
              >
                <BusyLabel active={action === "disconnect"} working="Disconnecting…">
                  Disconnect
                </BusyLabel>
              </button>
            </div>
          </div>

          {picking && (
            <div className="flex flex-col gap-3">
              <p className="text-sm text-gray-600">
                {pickedCount === 0 &&
                  `The ${DEFAULT_POST_COUNT} latest posts, currently shown on the site, are marked. `}
                Click posts to show them. Numbers show the display order, which
                follows the order you click. Choose from the latest{" "}
                {posts.length} posts. New Instagram posts can take up to an
                hour to appear here; use Refresh from Instagram to load them now.
              </p>
              <div className="grid max-h-[480px] grid-cols-3 gap-3 overflow-y-auto sm:grid-cols-4 lg:grid-cols-6">
                {posts.map((post) => {
                  const position = selected.indexOf(post.id);
                  const isSelected = position !== -1;
                  return (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => toggle(post.id)}
                      disabled={busy}
                      aria-pressed={isSelected}
                      className={`relative aspect-[4/5] overflow-hidden rounded-md border-2 bg-gray-200 ${
                        isSelected ? "border-primary" : "border-transparent"
                      }`}
                    >
                      <Image
                        src={post.image}
                        alt={post.caption?.slice(0, 60) || "Instagram post"}
                        fill
                        sizes="160px"
                        className={`object-cover ${isSelected ? "" : "opacity-70"}`}
                      />
                      {isSelected && (
                        <span className="absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-white">
                          {position + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => saveSelection(selected)}
                  disabled={busy || selected.length === 0}
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-1 text-sm text-white disabled:opacity-50"
                >
                  <BusyLabel active={action === "save"} working="Saving…">
                    Save {selected.length > 0 && `(${selected.length})`}
                  </BusyLabel>
                </button>
                <button
                  type="button"
                  onClick={() => saveSelection([])}
                  disabled={busy}
                  className="inline-flex items-center justify-center rounded-md border border-gray-400 px-3 py-1 text-sm text-black disabled:opacity-50"
                >
                  <BusyLabel active={action === "latest"} working="Saving…">
                    Show latest posts instead
                  </BusyLabel>
                </button>
                <button
                  type="button"
                  onClick={() => setPicking(false)}
                  disabled={busy}
                  className="rounded-md px-3 py-1 text-sm text-gray-600 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-2 flex flex-col gap-2">
          <p className="text-sm text-gray-600">
            Enter the client&apos;s Instagram username to show their public
            posts. The client doesn&apos;t log in or share anything. It must be
            a public Business or Creator account. Until connected, the uploaded
            images below are shown.
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={clientUsername}
              onChange={(e) => setClientUsername(e.target.value)}
              disabled={busy}
              placeholder="Instagram username, e.g. clientname"
              className="w-full rounded-md border-[1px] border-gray-300 bg-transparent py-1 pl-4 text-black focus:outline-none"
            />
            <button
              type="button"
              onClick={connectByUsername}
              disabled={busy || !clientUsername.trim()}
              className="inline-flex items-center justify-center shrink-0 rounded-md bg-primary px-4 py-1 text-sm text-white disabled:opacity-50"
            >
              <BusyLabel active={action === "username"} working="Connecting…">
                Connect
              </BusyLabel>
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Or, for an account that can&apos;t be read publicly (such as a private
            one), paste an access token its owner generated:
          </p>
          <input
            type="text"
            value={igUserId}
            onChange={(e) => setIgUserId(e.target.value)}
            disabled={busy}
            placeholder="Instagram account ID (only for Facebook Login tokens)"
            className="w-full rounded-md border-[1px] border-gray-300 bg-transparent py-1 pl-4 text-black focus:outline-none"
          />
          <div className="flex gap-2">
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              disabled={busy}
              placeholder="Instagram access token"
              className="w-full rounded-md border-[1px] border-gray-300 bg-transparent py-1 pl-4 text-black focus:outline-none"
            />
            <button
              type="button"
              onClick={connect}
              disabled={busy || !token.trim()}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-1 text-sm text-white disabled:opacity-50"
            >
              <BusyLabel active={action === "token"} working="Connecting…">
                Connect
              </BusyLabel>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstagramConnectPanel;
