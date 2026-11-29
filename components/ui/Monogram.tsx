export function Monogram({ className = "size-9" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`monogram-breathe relative flex shrink-0 items-center justify-center border border-line-strong font-serif text-[0.95rem] italic text-gold transition-[box-shadow,border-color] duration-500 group-hover:border-gold group-hover:shadow-[0_0_22px_-6px_rgb(197_163_106_/_0.7)] ${className}`}
    >
      <span className="absolute inset-[3px] border border-hairline" />
      AG
    </span>
  );
}
