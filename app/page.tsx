"use client";

import { useStore } from "@/store/useStore";
import { calculateBurnout } from "@/utils/burnout";

export default function Home() {
  const logs = useStore((state) => state.logs);
  const { score, risk } = calculateBurnout(logs);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <p className="text-lg">Burnout Score: {score.toFixed(2)}</p>

        <div className="mt-3">
          <span className="text-lg font-semibold">Risk Level: </span>
          <span
            className={`px-3 py-1 rounded text-white ${
              risk === "High"
                ? "bg-red-500"
                : risk === "Moderate"
                ? "bg-yellow-500"
                : "bg-green-500"
            }`}
          >
            {risk}
          </span>
        </div>
      </div>
    </div>
  );
}