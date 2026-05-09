import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "icon";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-stone-950 text-white shadow-lg shadow-stone-950/15 hover:bg-stone-800 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200",
  secondary:
    "border border-stone-300 bg-white text-stone-950 hover:border-stone-950 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-50 dark:hover:border-stone-400",
  outline:
    "border border-stone-300 bg-white/70 text-stone-950 hover:border-stone-950 dark:border-stone-700 dark:bg-stone-900/70 dark:text-stone-50",
  ghost: "text-stone-700 hover:bg-stone-100 hover:text-stone-950 dark:text-stone-200 dark:hover:bg-stone-900",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
  icon: "h-10 w-10 p-0",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      className={cx(
        "btn-lift inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 disabled:pointer-events-none disabled:opacity-50",
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: React.ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <Link
      className={cx(
        "btn-lift inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Card({
  className,
  interactive = false,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cx(
        interactive ? "premium-card" : "brand-surface",
        "rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function Badge({
  className,
  children,
  tone = "teal",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: "teal" | "rose" | "emerald" | "stone" }) {
  const tones = {
    teal: "border-teal-700/20 bg-teal-50 text-teal-800 dark:border-teal-300/20 dark:bg-teal-300/10 dark:text-teal-200",
    rose: "border-rose-700/20 bg-rose-50 text-rose-800 dark:border-rose-300/20 dark:bg-rose-300/10 dark:text-rose-200",
    emerald:
      "border-emerald-700/20 bg-emerald-50 text-emerald-800 dark:border-emerald-300/20 dark:bg-emerald-300/10 dark:text-emerald-200",
    stone: "border-stone-200 bg-white/80 text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200",
  };

  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-black uppercase tracking-[0.16em]",
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cx(
        "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 dark:border-stone-700 dark:bg-stone-900",
        className,
      )}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cx(
        "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 dark:border-stone-700 dark:bg-stone-900",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
