export default function GoldFrame({ children, className = "" }) {
  return (
    <div
      className={`relative rounded-sm border border-gold/60 bg-cream/80 p-6 shadow-[inset_0_0_0_1px_rgba(197,163,104,0.25)] ${className}`}
    >
      <span className="pointer-events-none absolute inset-2 rounded-sm border border-gold/30" />
      {children}
    </div>
  );
}
