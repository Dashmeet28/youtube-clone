"use client";

import { useState } from "react";

export default function LoginPage() {

  const [state, setState] = useState("");

  const southStates = [
    "Tamil Nadu",
    "Kerala",
    "Karnataka",
    "Andhra Pradesh",
    "Telangana",
  ];

  const sendOTP = () => {

    if (!state) {

      alert("Please Select State");

      return;
    }

    if (southStates.includes(state)) {

      alert(
        "OTP Sent To Registered Email"
      );

    } else {

      alert(
        "OTP Sent To Registered Mobile Number"
      );
    }
  };

  return (

    <div className="bg-black min-h-screen flex items-center justify-center text-white">

      <div className="bg-zinc-900 p-10 rounded-2xl w-[450px]">

        <h1 className="text-4xl font-bold mb-8 text-center">

          Login

        </h1>

        <select
          value={state}
          onChange={(e) =>
            setState(e.target.value)
          }
          className="w-full bg-black border border-gray-700 p-4 rounded-xl"
        >

          <option value="">
            Select State
          </option>

          <option value="Tamil Nadu">
            Tamil Nadu
          </option>

          <option value="Kerala">
            Kerala
          </option>

          <option value="Karnataka">
            Karnataka
          </option>

          <option value="Andhra Pradesh">
            Andhra Pradesh
          </option>

          <option value="Telangana">
            Telangana
          </option>

          <option value="Maharashtra">
            Maharashtra
          </option>

          <option value="Delhi">
            Delhi
          </option>

          <option value="West Bengal">
            West Bengal
          </option>

        </select>

        <button
          onClick={sendOTP}
          className="bg-red-600 w-full mt-6 py-4 rounded-xl"
        >

          Send OTP

        </button>

      </div>

    </div>
  );
}