"use client";

import { useEffect } from "react";

export default function LoadingDemo() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = sessionStorage.getItem("demo-url") || "/";
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#020617] text-white">
      <div className="loader mb-4"></div>
      <p className="text-lg text-cyan-400">Launching Live Demo…</p>

      <style jsx>{`
        .loader {
          width: 50px;
          height: 50px;
          border: 4px solid rgba(255, 255, 255, 0.2);
          border-top-color: #22d3ee;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
