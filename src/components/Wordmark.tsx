export default function Wordmark({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`font-display font-extrabold text-[1.45rem] leading-none tracking-tight ${light ? "text-white" : "text-ink"} ${className}`}>
      events<span className="relative">i<span aria-hidden className="absolute left-1/2 -translate-x-1/2 -top-[0.08em] h-[0.26em] w-[0.26em] rounded-full bg-marigold" /></span>sus
    </span>
  );
}
