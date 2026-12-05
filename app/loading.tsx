const SIZE = 80;
const THICKNESS = 3;
const SPIN_DURATION = "0.9s";
const RING_MASK = `radial-gradient(farthest-side, transparent calc(100% - ${THICKNESS}px), #000 calc(100% - ${THICKNESS - 1}px))`;

const styles = {
  page: "flex flex-col min-h-screen w-full items-center justify-center",
  box: "relative",
  ring: "animate-spin absolute inset-0 motion-reduce:[animation-duration:3s]",
  dotOrbit:
    "pointer-events-none animate-spin absolute inset-0 motion-reduce:[animation-duration:3s]",
  dot: "rounded-full absolute left-1/2 top-0",
  label: "mt-4 text-sm font-medium text-gray-300 tracking-wider",
};

const inlineStyles = {
  page: {
    background: `
      radial-gradient(50% 40% at 15% 90%, #6007B155 0%, transparent 70%),
      radial-gradient(45% 40% at 88% 10%, #C4046140 0%, transparent 70%),
      #0A0510`,
  },
  box: { width: SIZE, height: SIZE },
  ring: {
    animationDuration: SPIN_DURATION,
    background:
      "conic-gradient(from 0deg, transparent 0deg, #C40461 220deg, #FFCC00 360deg)",
    WebkitMask: RING_MASK,
    mask: RING_MASK,
    borderRadius: "9999px",
  },
  dotOrbit: { animationDuration: SPIN_DURATION },
  dot: {
    width: THICKNESS + 4,
    height: THICKNESS + 4,
    background: "#FFCC00",
    transform: "translate(-50%, -2px)",
    boxShadow: "0 0 10px 2px #FFCC0099",
  },
};

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={inlineStyles.page}
      className={styles.page}
    >
      <div style={inlineStyles.box} className={styles.box}>
        <div style={inlineStyles.ring} className={styles.ring} />
        <div
          aria-hidden
          style={inlineStyles.dotOrbit}
          className={styles.dotOrbit}
        >
          <span style={inlineStyles.dot} className={styles.dot} />
        </div>
      </div>

      <span className={styles.label}>Loading ...</span>
    </div>
  );
}