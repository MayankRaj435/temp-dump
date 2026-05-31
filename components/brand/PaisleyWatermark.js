export default function PaisleyWatermark() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
      aria-hidden
    >
      <svg width="100%" height="100%">
        <defs>
          <pattern
            id="paisley"
            x="0"
            y="0"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M60 10 C75 30 75 70 60 90 C45 70 45 30 60 10 Z"
              fill="#E6007E"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#paisley)" />
      </svg>
    </div>
  );
}
