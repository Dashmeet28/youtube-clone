"use client";

import Navbar from "../../../components/navbar/Navbar";
import Sidebar from "../../../components/sidebar/Sidebar";
import CommentSection from "../../../components/comments/CommentSection";

import { useEffect, useRef, useState } from "react";

export default function WatchPage() {

  const videoRef = useRef<HTMLVideoElement>(null);

  const [likes, setLikes] = useState(0);

  const [dislikes, setDislikes] = useState(0);

  const [tapCount, setTapCount] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  const handleDislike = () => {
    setDislikes(dislikes + 1);
  };

  const handleDownload = () => {

    const alreadyDownloaded =
      localStorage.getItem("downloaded");

    if (alreadyDownloaded) {

      alert(
        "Free users can download only 1 video per day"
      );

      return;
    }

    localStorage.setItem("downloaded", "true");

    alert("Video Downloaded Successfully");
  };

  const handleVideoTap = (position: string) => {

    setTapCount((prev) => prev + 1);

    if (!videoRef.current) return;

    if (position === "right") {

      videoRef.current.currentTime += 10;
    }

    if (position === "left") {

      videoRef.current.currentTime -= 10;
    }

    if (position === "center") {

      if (videoRef.current.paused) {

        videoRef.current.play();

      } else {

        videoRef.current.pause();
      }
    }

    setTimeout(() => {

      setTapCount(0);

    }, 500);
  };

  useEffect(() => {

    if (tapCount === 3) {

      alert("Next Video");
    }

  }, [tapCount]);

  return (

    <div className="bg-black min-h-screen text-white">

      <Navbar />

      <Sidebar />

      <main className="ml-64 pt-24 px-10">

        <div className="relative">

          <video
            ref={videoRef}
            controls
            className="w-full rounded-2xl"
          >

            <source
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="video/mp4"
            />

          </video>

          <div className="absolute inset-0 flex">

            <div
              className="w-1/3"
              onDoubleClick={() =>
                handleVideoTap("left")
              }
            ></div>

            <div
              className="w-1/3"
              onClick={() =>
                handleVideoTap("center")
              }
            ></div>

            <div
              className="w-1/3"
              onDoubleClick={() =>
                handleVideoTap("right")
              }
            ></div>

          </div>

        </div>

        <h1 className="text-5xl font-bold mt-6">

          Next.js Full Course

        </h1>

        <p className="text-gray-400 text-2xl mt-2">

          Frontend Master

        </p>

        <div className="flex gap-6 mt-8">

          <button
            onClick={handleLike}
            className="bg-zinc-800 px-8 py-4 rounded-2xl text-2xl"
          >
            👍 Like {likes}
          </button>

          <button
            onClick={handleDislike}
            className="bg-zinc-800 px-8 py-4 rounded-2xl text-2xl"
          >
            👎 Dislike {dislikes}
          </button>

          <button
            onClick={handleDownload}
            className="bg-red-600 px-8 py-4 rounded-2xl text-2xl"
          >
            Download
          </button>

        </div>

        <CommentSection />

      </main>

    </div>
  );
}