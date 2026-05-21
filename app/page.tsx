"use client";

import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/sidebar/Sidebar";
import VideoCard from "../components/video/VideoCard";

const videos = [
  {
    id: 1,
    title: "Building YouTube Clone",
    channel: "CodeWithJassu",
    thumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },

  {
    id: 2,
    title: "Next.js Full Course",
    channel: "Frontend Master",
    thumbnail:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
  },

  {
    id: 3,
    title: "React Interview Questions",
    channel: "Tech Simplified",
    thumbnail:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },

  {
    id: 4,
    title: "MongoDB Tutorial",
    channel: "Dev World",
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
];

export default function HomePage() {

  return (
    <div className="bg-black min-h-screen text-white">

      <Navbar />

      <Sidebar />

      <main className="ml-64 pt-24 px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {videos.map((video) => (

            <VideoCard
              key={video.id}
              id={video.id}
              title={video.title}
              channel={video.channel}
              thumbnail={video.thumbnail}
            />

          ))}

        </div>

      </main>

    </div>
  );
}