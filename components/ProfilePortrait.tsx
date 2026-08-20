"use client";

import Image from "next/image";
import { useState } from "react";

export function ProfilePortrait({ className = "" }: { className?: string }) {
  const [missing, setMissing] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-soft ${className}`}>
      {!missing ? (
        <Image
          alt="Portrait of Akina Alegre"
          className="object-cover"
          fill
          onError={() => setMissing(true)}
          sizes="(max-width: 768px) 80vw, 360px"
          src="/profile/akina-portrait.jpg"
        />
      ) : (
        <div className="grid size-full place-items-center border border-dashed border-white/15 bg-[linear-gradient(145deg,rgba(255,141,199,.12),transparent_55%)] p-5 text-center">
          <div>
            <span className="block text-4xl font-black text-accent">AA</span>
            <span className="mt-3 block font-mono text-[10px] text-muted">
              /profile/akina-portrait.jpg
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
