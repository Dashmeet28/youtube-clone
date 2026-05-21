"use client";

import { useRef } from "react";

export default function GesturePlayer({ src }: any) {

  const videoRef = useRef<HTMLVideoElement>(null);

  const handleDoubleClick = (side: string) => {

    if (!videoRef.current) return;

    if (side === "right") {
      videoRef.current.currentTime += 10;
    }

    if (side === "left") {
      videoRef.current.currentTime -= 10;
    }
  };

  return (
    <div className="relative">

      <video
        ref={videoRef}
        controls
        className="w-full rounded-2xl"
      >
        <source src={src} />
      </video>

      <div
        className="absolute left-0 top-0 w-1/2 h-full"
        onDoubleClick={() => handleDoubleClick("left")}
      />

      <div
        className="absolute right-0 top-0 w-1/2 h-full"
        onDoubleClick={() => handleDoubleClick("right")}
      />

    </div>
  );
}