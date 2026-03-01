"use client";

import { useStore } from "@/store/useStore";

export default function StressLog() {
  const addStress = useStore((state) => state.addStress);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Log Stress Level</h1>

      <div className="flex gap-4">
        <button
          onClick={() => addStress("low")}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Low
        </button>

        <button
          onClick={() => addStress("medium")}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Medium
        </button>

        <button
          onClick={() => addStress("high")}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          High
        </button>
      </div>
    </div>
  );
}
