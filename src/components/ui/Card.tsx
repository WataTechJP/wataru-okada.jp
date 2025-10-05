import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className="bg-gray-100 rounded-md m-32 p-6 text-black">
      <div className={`bg-white shadow-lg rounded-2xl p-6 ${className}`}>
        {children}
      </div>
    </div>
  );
}
