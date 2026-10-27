const SIZE = 80;
const THICKNESS = 3;

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        background: `
          radial-gradient(50% 40% at 15% 90%, #6007B155 0%, transparent 70%),
          radial-gradient(45% 40% at 88% 10%, #C4046140 0%, transparent 70%),
          #0A0510`,
      }}
      className="
        flex flex-col
        min-h-screen w-full
        items-center justify-center
      "
    >
      {/* کانتینر نگهدارنده حلقه و نقطه */}
      <div
        style={{ width: SIZE, height: SIZE }}
        className="
          relative
        "
      >
        {/*حلقه*/}
        <div
          style={{
            animationDuration: "0.9s",
            background:
              "conic-gradient(from 0deg, transparent 0deg, #C40461 220deg, #FFCC00 360deg)",
            WebkitMask: `radial-gradient(farthest-side, transparent calc(100% - ${THICKNESS}px), #000 calc(100% - ${THICKNESS - 1}px))`,
            mask: `radial-gradient(farthest-side, transparent calc(100% - ${THICKNESS}px), #000 calc(100% - ${THICKNESS - 1}px))`,
            borderRadius: "9999px",
          }}
          className="
            animate-spin
            absolute inset-0 motion-reduce:[animation-duration:3s]
          "
        />
        {/* نقطه */}
        <div
          aria-hidden
          style={{ animationDuration: "0.9s" }}
          className="
            pointer-events-none animate-spin
            absolute inset-0 motion-reduce:[animation-duration:3s]
          "
        >
          <span
            style={{
              width: THICKNESS + 4,
              height: THICKNESS + 4,
              background: "#FFCC00",
              transform: `translate(-50%, ${-2}px)`,
              boxShadow: "0 0 10px 2px #FFCC0099",
            }}
            className="
              rounded-full
              absolute left-1/2 top-0
            "
          />
        </div>
      </div>

      <span
        className="
          mt-4
          text-sm font-medium text-gray-300 tracking-wider
        "
      >
        Loading ...
      </span>
    </div>
  );
}
