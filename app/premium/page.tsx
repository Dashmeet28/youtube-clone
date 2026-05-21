"use client";

import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";

export default function PremiumPage() {

  const buyPlan = (plan: string) => {

    localStorage.setItem("plan", plan);

    alert(`${plan} Plan Activated`);

    alert("Invoice Email Sent Successfully");

  };

  return (

    <div className="bg-black min-h-screen text-white">

      <Navbar />

      <Sidebar />

      <main className="ml-64 pt-24 px-10">

        <h1 className="text-5xl font-bold mb-10">
          Upgrade Plans
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-zinc-900 p-8 rounded-2xl">

            <h2 className="text-4xl font-bold">
              Bronze
            </h2>

            <p className="mt-4 text-2xl">
              ₹10
            </p>

            <p className="mt-4 text-gray-400">
              7 Minutes Watch Time
            </p>

            <button
              onClick={() => buyPlan("Bronze")}
              className="bg-red-600 w-full mt-8 py-4 rounded-xl"
            >
              Buy Plan
            </button>

          </div>

          <div className="bg-zinc-900 p-8 rounded-2xl">

            <h2 className="text-4xl font-bold">
              Silver
            </h2>

            <p className="mt-4 text-2xl">
              ₹50
            </p>

            <p className="mt-4 text-gray-400">
              10 Minutes Watch Time
            </p>

            <button
              onClick={() => buyPlan("Silver")}
              className="bg-red-600 w-full mt-8 py-4 rounded-xl"
            >
              Buy Plan
            </button>

          </div>

          <div className="bg-zinc-900 p-8 rounded-2xl">

            <h2 className="text-4xl font-bold">
              Gold
            </h2>

            <p className="mt-4 text-2xl">
              ₹100
            </p>

            <p className="mt-4 text-gray-400">
              Unlimited Watch Time
            </p>

            <button
              onClick={() => buyPlan("Gold")}
              className="bg-red-600 w-full mt-8 py-4 rounded-xl"
            >
              Buy Plan
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}