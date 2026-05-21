"use client";

export default function VideoPlayer() {

  return (

    <div className="w-full">

      <video
        controls
        className="w-full h-[500px] rounded-2xl object-cover"
      >
        <source src="/sample.mp4" type="video/mp4" />
      </video>

    </div>
  );
}