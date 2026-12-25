"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { ConfirmDialog } from "@/app/components/AdminUI";

type Request = {
  title: string;
  description?: string;
  confirmLabel?: string;
  onConfirm: () => void | Promise<void>;
};

const ConfirmContext = createContext<(request: Request) => void>(() => {});
export const useConfirm = () => useContext(ConfirmContext);

/** One shared confirmation popup for everything inside it. */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<Request | null>(null);
  const [open, setOpen] = useState(false);
  const confirm = useCallback((next: Request) => {
    setRequest(next);
    setOpen(true);
  }, []);

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={request?.title}
        description={request?.description}
        confirmLabel={request?.confirmLabel || "Remove"}
        onConfirm={() => request?.onConfirm()}
      />
    </ConfirmContext.Provider>
  );
}
