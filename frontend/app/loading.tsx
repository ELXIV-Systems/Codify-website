/* app/loading.tsx */
const SIZE = 80; // ring diameter in px — قطر حلقه
const THICKNESS = 3; // ring thickness in px — ضخامت حلقه

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex min-h-screen w-full flex-col items-center justify-center"
      style={{
        background: `
          radial-gradient(50% 40% at 15% 90%, #6007B155 0%, transparent 70%),
          radial-gradient(45% 40% at 88% 10%, #C4046140 0%, transparent 70%),
          #0A0510`,
      }}
    >
      {/* کانتینر نگهدارنده حلقه و نقطه */}
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        {/* Rotating ring — حلقهٔ چرخان */}
        <div
          className="absolute inset-0 animate-spin motion-reduce:[animation-duration:3s]"
          style={{
            animationDuration: "0.9s",
            background:
              "conic-gradient(from 0deg, transparent 0deg, #C40461 220deg, #FFCC00 360deg)",
            WebkitMask: `radial-gradient(farthest-side, transparent calc(100% - ${THICKNESS}px), #000 calc(100% - ${THICKNESS - 1}px))`,
            mask: `radial-gradient(farthest-side, transparent calc(100% - ${THICKNESS}px), #000 calc(100% - ${THICKNESS - 1}px))`,
            borderRadius: "9999px",
          }}
        />

        {/* The dot sits outside the masked ring */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 animate-spin motion-reduce:[animation-duration:3s]"
          style={{ animationDuration: "0.9s" }}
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
      </div>

      {/* متن لودینگ قابل رویت زیر حلقه */}
      <span className="mt-4 text-sm font-medium text-gray-300 tracking-wider">
        Loading ...
      </span>
    </div>
  );
}