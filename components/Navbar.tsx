"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex gap-6 p-4 bg-white shadow">
      <Link href="/" className="font-semibold hover:text-blue-500">
        Dashboard
      </Link>
      <Link href="/log-work" className="hover:text-blue-500">
        Log Work
      </Link>
      <Link href="/log-stress" className="hover:text-blue-500">
        Log Stress
      </Link>
      <Link href="/insights" className="hover:text-blue-500">
        Insights
      </Link>
    </div>
  );
}