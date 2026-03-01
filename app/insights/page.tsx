"use client";

import { useStore } from "@/store/useStore";
import { calculateBurnout } from "@/utils/burnout";

export default function Insights() {
  const logs = useStore((state) => state.logs);
  const { risk } = calculateBurnout(logs);

  const recommendation =
    risk === "High"
      ? "⚠ You are at high risk. Take breaks and reduce workload."
      : risk === "Moderate"
      ? "Maintain work-life balance."
      : "You're doing well. Keep it up!";

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Weekly Insights</h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-lg mb-2">Risk Level: {risk}</p>
        <p className="text-gray-700">{recommendation}</p>
      </div>
    </div>
  );
}
