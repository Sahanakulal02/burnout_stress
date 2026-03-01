"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";

export default function WorkLog() {
  const [hours, setHours] = useState("");
  const addWork = useStore((state) => state.addWork);

  const handleSubmit = () => {
    if (!hours) return;
    addWork(Number(hours));
    setHours("");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Log Work Hours</h1>

      <div className="flex gap-3">
        <input
          type="number"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          className="border p-2 rounded w-40"
          placeholder="Enter hours"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
