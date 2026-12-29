"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { useStore } from "./store-provider";

const platforms = [
  { id: "java", label: "Java Edition", hint: "Windows, macOS & Linux" },
  { id: "bedrock", label: "Bedrock Edition", hint: "Windows, console & mobile" },
] as const;

export function LoginDialog() {
  const { loginOpen, setLoginOpen, account, setAccount } = useStore();
  const [platform, setPlatform] = React.useState<"java" | "bedrock">("java");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("name")).trim();
    if (!name) return;
    setAccount({ name, platform });
    setLoginOpen(false);
  }

  return (
    <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
      <DialogContent>
        <DialogTitle>Minecraft login</DialogTitle>
        <DialogDescription>Select your platform</DialogDescription>
        <div className="grid grid-cols-2 gap-2">
          {platforms.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={platform === p.id}
              onClick={() => setPlatform(p.id)}
              className={cn(
                "cursor-pointer rounded-lg border p-4 text-left",
                platform === p.id ? "border-primary bg-accent" : "bg-secondary",
              )}
            >
              <span className="block font-bold">{p.label}</span>
              <span className="text-xs text-muted-foreground">{p.hint}</span>
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="grid gap-3">
          <label htmlFor="mc-name" className="font-semibold">
            {platform === "java" ? "Java profile name" : "Bedrock gamertag"}
          </label>
          <Input
            id="mc-name"
            name="name"
            required
            maxLength={16}
            pattern={platform === "java" ? "[A-Za-z0-9_]{3,16}" : "[A-Za-z0-9_ ]{1,16}"}
            placeholder="Enter your in-game name"
          />
          <p className="text-xs text-muted-foreground">Enter your in-game name, including any underscores.</p>
          <Button type="submit" size="lg">Log in</Button>
          {account && (
            <Button type="button" variant="ghost" onClick={() => setAccount(null)}>Log out {account.name}</Button>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
