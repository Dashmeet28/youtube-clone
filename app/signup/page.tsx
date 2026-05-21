"use client";

export default function SignupPage() {

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center">

      <div className="bg-zinc-900 p-10 rounded-2xl w-full max-w-md border border-zinc-800">

        <h1 className="text-3xl font-bold mb-8 text-center">
          Create Account
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
          />

          <button className="w-full bg-red-600 py-4 rounded-xl hover:bg-red-700 transition">

            Create Account

          </button>

        </div>

      </div>

    </div>
  );
}