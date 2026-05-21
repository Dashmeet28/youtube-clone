"use client";

import Link from "next/link";

interface Props {
  id: number;
  title: string;
  channel: string;
  thumbnail: string;
}

export default function VideoCard({
  id,
  title,
  channel,
  thumbnail,
}: Props) {

  return (

    <Link href={`/watch/${id}`}>

      <div className="cursor-pointer hover:scale-[1.02] transition duration-300">

        <img
          src={thumbnail}
          alt={title}
          className="w-full h-[220px] object-cover rounded-2xl"
        />

        <h2 className="text-2xl font-bold mt-4">
          {title}
        </h2>

        <p className="text-gray-400 mt-2">
          {channel}
        </p>

      </div>

    </Link>
  );
}