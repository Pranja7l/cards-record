import { ReactNode } from "react";

export default function SectionContainer({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="w-full max-w-3xl bg-card text-card-foreground p-6 rounded-2xl shadow-sm border border-border">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {children}
    </section>
  );
}
