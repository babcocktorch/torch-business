/**
 * The Torch motif as a decorative watermark. Purely visual: hidden from
 * assistive technology and never intercepts clicks.
 */
const Motif = ({ className = "" }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="/images/torch-motif.svg"
    alt=""
    aria-hidden="true"
    width={772}
    height={836}
    className={`pointer-events-none select-none absolute ${className}`}
  />
);

export default Motif;
