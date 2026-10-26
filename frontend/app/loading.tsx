/* app/loading.tsx
   Generic route loading UI — no brand name, no minimum time.
   لودینگ عمومی برای رفتن بین صفحه‌ها؛ بدون نام برند و بدون مکث اجباری. */

const SIZE = 100; // ring diameter in px — قطر حلقه
const THICKNESS = 3; // ring thickness in px — ضخامت حلقه

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex min-h-screen w-full items-center justify-center"
      style={{
        background: `
          radial-gradient(50% 40% at 15% 90%, #6007B155 0%, transparent 70%),
          radial-gradient(45% 40% at 88% 10%, #C4046140 0%, transparent 70%),
          #0A0510`,
      }}
    >
      {/* Rotating ring — حلقهٔ چرخان */}
      <div
        className="relative animate-spin motion-reduce:[animation-duration:3s]"
        style={{
          width: SIZE,
          height: SIZE,
          animationDuration: "0.9s",
          background:
            "conic-gradient(from 0deg, transparent 0deg, #C40461 220deg, #FFCC00 360deg)",
          WebkitMask: `radial-gradient(farthest-side, transparent calc(100% - ${THICKNESS}px), #000 calc(100% - ${THICKNESS - 1}px))`,
          mask: `radial-gradient(farthest-side, transparent calc(100% - ${THICKNESS}px), #000 calc(100% - ${THICKNESS - 1}px))`,
          borderRadius: "9999px",
        }}
      >
        {/* Yellow head dot — نقطهٔ زرد سر حلقه */}
      </div>

      {/* The dot sits outside the masked ring so the mask doesn't clip it */}
      <div
        aria-hidden
        className="pointer-events-none absolute animate-spin motion-reduce:[animation-duration:3s]"
        style={{ width: SIZE, height: SIZE, animationDuration: "0.9s" }}
      >
        <span
          className="absolute left-1/2 top-0 rounded-full"
          style={{
            width: THICKNESS + 4,
            height: THICKNESS + 4,
            background: "#FFCC00",
            transform: `translate(-50%, ${-2}px)`,
            boxShadow: "0 0 10px 2px #FFCC0099",
          }}
        />
      </div>

      <span className="sr-only">Loading</span>
    </div>
  );
}
