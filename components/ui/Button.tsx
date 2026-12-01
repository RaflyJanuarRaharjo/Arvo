import clsx from "clsx";

type Variant = "primary" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-zinc-50 text-zinc-950 hover:bg-zinc-200 hover:-translate-y-px hover:shadow-lg hover:shadow-black/30 font-semibold",
  outline: "border border-zinc-700 text-zinc-100 hover:border-zinc-500 hover:bg-zinc-800/40 font-medium",
  ghost: "bg-zinc-800/40 border border-zinc-700 text-zinc-100 hover:bg-zinc-800 font-medium",
};

export function Button({
  variant = "primary",
  className,
  href,
  children,
  ...rest
}: { variant?: Variant; href?: string; className?: string; children: React.ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = clsx(
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm transition duration-150 ease-out active:scale-[0.98]",
    styles[variant],
    className,
  );
  if (href)
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
