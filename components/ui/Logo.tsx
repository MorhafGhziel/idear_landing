type Props = {
  /** Height of the mark in px; the wordmark scales alongside it. */
  size?: number;
  /** Hide the "IEDAR" wordmark and show the mark alone. */
  markOnly?: boolean;
  className?: string;
};

/**
 * The IEDAR mark, redrawn as a five-point polygon.
 *
 * Replaces the 1.3 MB base64-in-SVG export that shipped before: this inherits
 * currentColor, so one component serves both the light and the dark rooms.
 */
export default function Logo({ size = 26, markOnly = false, className }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      {/* The name lives on the svg: a bare span has role=generic, which ARIA
          forbids from carrying an author-supplied name, so AT ignores it. */}
      <svg
        viewBox="0 0 563 359"
        height={size}
        width={(size * 563) / 359}
        fill="currentColor"
        role="img"
        aria-label="إيدار"
      >
        <path d="M0 147 415 0l148 120v239H0z" />
      </svg>
      {!markOnly && (
        <span
          aria-hidden
          className="track-wide font-medium leading-none"
          style={{ fontSize: size * 0.68 }}
        >
          IEDAR
        </span>
      )}
    </span>
  );
}
