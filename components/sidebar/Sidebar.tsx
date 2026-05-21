import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="fixed top-16 left-0 w-60 h-screen bg-black border-r border-gray-800 p-5">

      <div className="flex flex-col gap-8 text-lg">

        <Link href="/" className="hover:text-red-500">
          🏠 Home
        </Link>

        <Link href="/shorts" className="hover:text-red-500">
          🎬 Shorts
        </Link>

        <Link href="/subscriptions" className="hover:text-red-500">
          📺 Subscriptions
        </Link>

        <Link href="/downloads" className="hover:text-red-500">
          ⬇ Downloads
        </Link>

        <Link href="/premium" className="hover:text-red-500">
          💎 Premium
        </Link>

        <Link href="/videocall" className="hover:text-red-500">
          📞 Video Call
        </Link>

      </div>

    </div>
  );
}