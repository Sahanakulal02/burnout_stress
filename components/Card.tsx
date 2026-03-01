"use client";

import React from "react";

interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export default function Card({ children, title, className = "" }: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-md p-5 ${className}`}
    >
      {title && (
        <h2 className="text-xl font-semibold mb-3">{title}</h2>
      )}

      <div>{children}</div>
    </div>
  );
}