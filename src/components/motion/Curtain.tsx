/**
 * The pearl curtain. A still picture of it closed is there from the first paint;
 * lib/motion/curtain draws the moving cloth on the canvas above.
 */
export default function Curtain({ ref, className = "" }: { ref?: React.Ref<HTMLDivElement>; className?: string }) {
  return (
    <div ref={ref} className={`curtain ${className}`} aria-hidden="true">
      <i data-curtain="left" />
      <i data-curtain="right" />
      <canvas width={0} height={0} />
    </div>
  );
}
