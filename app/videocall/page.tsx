"use client";

import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";

export default function VideoCallPage() {

  const startCall = () => {
    alert("Video Call Started");
  };

  const shareScreen = () => {
    alert("Screen Sharing Started");
  };

  const recordCall = () => {
    alert("Recording Started");
  };

  return (

    <div className="bg-black min-h-screen text-white">

      <Navbar />

      <Sidebar />

      <main className="ml-64 pt-24 px-10">

        <h1 className="text-5xl font-bold mb-10">
          Video Call
        </h1>

        <div className="bg-zinc-900 rounded-2xl h-[500px] flex items-center justify-center">

          <h2 className="text-4xl">
            Video Call Screen
          </h2>

        </div>

        <div className="flex gap-5 mt-8">

          <button
            onClick={startCall}
            className="bg-green-600 px-8 py-4 rounded-xl"
          >
            Start Call
          </button>

          <button
            onClick={shareScreen}
            className="bg-blue-600 px-8 py-4 rounded-xl"
          >
            Share Screen
          </button>

          <button
            onClick={recordCall}
            className="bg-red-600 px-8 py-4 rounded-xl"
          >
            Record Call
          </button>

        </div>

      </main>

    </div>
  );
}