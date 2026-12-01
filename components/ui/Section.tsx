import clsx from "clsx";

/** Full-width section with the 1280px railed container used across the page. */
export function Section({
  id,
  children,
  className,
  innerClassName,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <section id={id} className={clsx("relative bg-zinc-900", className)}>
      <div className={clsx("mx-auto max-w-[1280px] border-x border-zinc-800", innerClassName)}>{children}</div>
    </section>
  );
}
