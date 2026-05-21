"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {

  const [search, setSearch] = useState("");

  const handleSearch = () => {

    if (!search.trim()) {

      alert("Please enter something to search");

      return;
    }

    alert(`Searching for: ${search}`);
  };

  return (

    <div className="fixed top-0 left-0 right-0 h-16 bg-black border-b border-gray-800 flex items-center justify-between px-6 z-50">

      <Link
        href="/"
        className="flex items-center gap-3"
      >

        <h1 className="text-3xl font-bold text-red-600">

          YouTube

        </h1>

      </Link>

      <div className="flex items-center w-[500px]">

        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="flex-1 bg-zinc-900 border border-gray-700 px-5 py-2 rounded-l-full outline-none text-white"
        />

        <button
          onClick={handleSearch}
          className="bg-zinc-800 border border-gray-700 px-5 py-2 rounded-r-full hover:bg-zinc-700"
        >

          🔍

        </button>

      </div>

      <Link href="/login">

        <button className="bg-zinc-800 px-5 py-2 rounded-full hover:bg-zinc-700">

          Login

        </button>

      </Link>

    </div>
  );
}