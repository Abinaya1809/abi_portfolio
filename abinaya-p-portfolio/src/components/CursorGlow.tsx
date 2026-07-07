import React, { useEffect, useState, useRef } from "react";

interface Spark {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
  alpha: number;
}

export default function CursorGlow() {
  const [coords, setCoords] = useState({ x: -100, y: -100 });
  const [sparks, setSparks] = useState<Spark[]>([]);
  const sparkIdRef = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });

      // Spawn a spark with a probability to prevent overcrowding
      if (Math.random() > 0.6) {
        const isMomoPink = Math.random() > 0.5;
        const color = isMomoPink ? "rgba(255, 110, 127, 0.8)" : "rgba(255, 123, 84, 0.8)";
        
        const newSpark: Spark = {
          id: sparkIdRef.current++,
          x: e.clientX,
          y: e.clientY + window.scrollY, // match absolute document layout
          size: Math.random() * 4 + 2,
          color,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2 - 1.5, // float upwards slightly
          alpha: 1.0
        };

        setSparks((prev) => [...prev.slice(-30), newSpark]); // Keep max 30 sparks
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Update spark positions & animate them
  useEffect(() => {
    const interval = setInterval(() => {
      setSparks((prevSparks) =>
        prevSparks
          .map((spark) => ({
            ...spark,
            x: spark.x + spark.vx,
            y: spark.y + spark.vy,
            alpha: spark.alpha - 0.05
          }))
          .filter((spark) => spark.alpha > 0)
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Glow orb follow effect */}
      <div
        className="hidden md:block fixed pointer-events-none z-50 rounded-full transition-transform duration-75 -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${coords.x}px`,
          top: `${coords.y}px`,
          width: "30px",
          height: "30px",
          border: "1px solid rgba(255, 123, 84, 0.4)",
          background: "radial-gradient(circle, rgba(255, 123, 84, 0.15) 0%, transparent 80%)",
          boxShadow: "0 0 15px rgba(255, 123, 84, 0.2)",
        }}
      />
      <div
        className="hidden md:block fixed pointer-events-none z-50 rounded-full transition-transform duration-150 -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${coords.x}px`,
          top: `${coords.y}px`,
          width: "8px",
          height: "8px",
          backgroundColor: "#ff7b54",
          boxShadow: "0 0 10px #ff7b54, 0 0 20px #ff7b54",
        }}
      />

      {/* Floating Sparkles absolute container */}
      <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none overflow-hidden z-40">
        {sparks.map((spark) => (
          <div
            key={spark.id}
            className="absolute rounded-full"
            style={{
              left: `${spark.x}px`,
              top: `${spark.y}px`,
              width: `${spark.size}px`,
              height: `${spark.size}px`,
              backgroundColor: spark.color,
              opacity: spark.alpha,
              boxShadow: `0 0 ${spark.size * 2}px ${spark.color}`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>
    </>
  );
}
