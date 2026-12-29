"use client";

import * as React from "react";

import { site } from "@/lib/config";

export function CopyIp({ children, className }: { children: React.ReactNode; className?: string }) {
  const [status, setStatus] = React.useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.ip);
      setStatus("Copied!");
    } catch {
      setStatus(site.ip);
    }
    setTimeout(() => setStatus(""), 2000);
  }

  return (
    <button type="button" onClick={copy} className={`cursor-pointer ${className ?? ""}`}>
      {children}
      <span role="status" className="block text-sm font-bold text-primary">{status}</span>
    </button>
  );
}
