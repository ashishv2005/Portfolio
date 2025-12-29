// "use client";

// import { useEffect, useState } from "react";

// export default function Preloader() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Wait for animation to finish (approx 4.5s)
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 4500);

//     return () => clearTimeout(timer);
//   }, []);

//   if (!loading) return null;

//   return (
//     <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,_#4c1d95_0%,_#0f0518_100%)] transition-opacity duration-700 ease-out">
//       {/* Logo Container */}
//       <div className="relative mb-6 h-40 w-40">
//         <svg
//           viewBox="0 0 100 100"
//           xmlns="http://www.w3.org/2000/svg"
//           className="h-full w-full"
//         >
//           {/* Complex Continuous Line Path:
//             1. Starts at bottom center.
//             2. Draws up to top right.
//             3. Crosses down to bottom left.
//             4. Crosses up to top left.
//             5. Draws down to bottom right.
//             6. Closes back at bottom center.
//             This creates the 'star/diamond' intersecting effect.
//           */}
//           <path
//             className="logo-path"
//             d="M 50 90 L 85 30 L 15 70 L 85 70 L 15 30 L 50 90"
//             fill="none"
//             stroke="white"
//             strokeWidth="1.5"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//       </div>

//       {/* Text Animation */}
//       {/* <div className="animate-fade-in-up font-mono text-xl tracking-[0.3em] text-white opacity-0">
//         BUILD A CAREER
//       </div> */}
//     </div>
//   );
// }
