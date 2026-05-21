"use client";

import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";

export default function DownloadsPage() {

  const downloads = [
    "Next.js Full Course",
    "React Interview Questions",
  ];

  return (

    <div className="bg-black min-h-screen text-white">

      <Navbar />

      <Sidebar />

      <main className="ml-64 pt-24 px-10">

        <h1 className="text-5xl font-bold mb-10">
          Downloads
        </h1>

        <div className="space-y-5">

          {downloads.map((video, index) => (

            <div
              key={index}
              className="bg-zinc-900 p-6 rounded-2xl"
            >

              <h2 className="text-2xl">
                {video}
              </h2>

            </div>

          ))}

        </div>

      </main>

    </div>
  );
}