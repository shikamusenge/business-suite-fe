"use client"

import { useEffect, useState } from "react"

export function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-gray-950 dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-50 dark:opacity-30"></div>

      {/* Animated gradient orbs */}
      <div
        className="absolute w-96 h-96 bg-gradient-to-br from-blue-400/30 dark:from-blue-700/30 via-green-400/20 dark:via-green-700/20 to-yellow-400/30 dark:to-yellow-700/30 rounded-full blur-3xl animate-pulse"
        style={{
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          top: "10%",
          left: "10%",
        }}
      />
      <div
        className="absolute w-80 h-80 bg-gradient-to-br from-green-400/25 dark:from-green-700/25 via-yellow-400/20 dark:via-yellow-700/20 to-red-400/25 dark:to-red-700/25 rounded-full blur-3xl animate-pulse"
        style={{
          transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * -0.015}px)`,
          bottom: "15%",
          right: "15%",
          animationDelay: "1s",
        }}
      />
      <div
        className="absolute w-64 h-64 bg-gradient-to-br from-yellow-400/20 dark:from-yellow-700/20 via-red-400/15 dark:via-red-700/15 to-blue-400/20 dark:to-blue-700/20 rounded-full blur-2xl animate-pulse"
        style={{
          transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
          top: "50%",
          left: "50%",
          animationDelay: "2s",
        }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0">
        <div
          className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-500/20 dark:bg-blue-700/20 rotate-45 animate-bounce"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute top-3/4 right-1/4 w-3 h-3 bg-green-500/20 dark:bg-green-700/20 rounded-full animate-bounce"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-3/4 w-2 h-8 bg-yellow-500/20 dark:bg-yellow-700/20 animate-bounce"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-1/4 left-1/2 w-6 h-6 bg-red-500/20 dark:bg-red-700/20 rotate-12 animate-bounce"
          style={{ animationDelay: "3s" }}
        />
      </div>
    </div>
  )
}
