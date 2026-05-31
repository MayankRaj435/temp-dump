export function Input({ label, id, className = "", ...props }) {
  return (
    <label className="block w-full">
      {label && (
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-gold">
          {label}
        </span>
      )}
      <input
        id={id}
        className={`w-full rounded-sm border border-gold/40 bg-white/80 px-4 py-3 text-ink outline-none transition focus:border-magenta focus:ring-2 focus:ring-magenta/20 ${className}`}
        {...props}
      />
    </label>
  );
}

export function Textarea({ label, id, className = "", ...props }) {
  return (
    <label className="block w-full">
      {label && (
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-gold">
          {label}
        </span>
      )}
      <textarea
        id={id}
        className={`min-h-[120px] w-full resize-y rounded-sm border border-gold/40 bg-white/80 px-4 py-3 text-ink outline-none transition focus:border-magenta focus:ring-2 focus:ring-magenta/20 ${className}`}
        {...props}
      />
    </label>
  );
}
