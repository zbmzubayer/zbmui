import { Calendar } from "@/registry/default/ui/calendar";

const sizes = [
  { label: "Extra small", size: "xs" },
  { label: "Small", size: "sm" },
  { label: "Default", size: "default" },
  { label: "Large", size: "lg" },
  { label: "Extra large", size: "xl" },
] as const;

export function CalendarDemo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      {sizes.map(({ label, size }) => (
        <div key={size} className="flex flex-col items-center gap-3">
          <span className="text-muted-foreground text-xs">{label}</span>
          <Calendar size={size} />
        </div>
      ))}
    </div>
  );
}
