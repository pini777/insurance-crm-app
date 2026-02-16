import { clsx } from "clsx";
import type { ButtonHTMLAttributes, InputHTMLAttributes } from "react";

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("rounded-2xl bg-white shadow-sm border border-zinc-200", className)}>{children}</div>;
}

export function CardHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="p-5 border-b border-zinc-200">
      <div className="text-lg font-semibold">{title}</div>
      {subtitle ? <div className="text-sm text-zinc-500 mt-1">{subtitle}</div> : null}
    </div>
  );
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("p-5", className)}>{children}</div>;
}

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" }) {
  const { className, variant = "primary", ...rest } = props;
  return (
    <button
      className={clsx(
        "rounded-xl px-4 py-2 text-sm font-medium transition border",
        variant === "primary"
          ? "bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800"
          : "bg-transparent text-zinc-700 border-transparent hover:bg-zinc-100",
        className
      )}
      {...rest}
    />
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  const { className, ...rest } = props;
  return (
    <input
      className={clsx(
        "w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-300",
        className
      )}
      {...rest}
    />
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-xs text-zinc-600 mb-1">{children}</div>;
}

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700 border border-zinc-200">{children}</span>;
}
