import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "success" | "danger" | "warning";
}

const variantStyles = {
  default: "bg-card border-border",
  success: "bg-emerald-500/5 border-emerald-500/20",
  danger: "bg-red-500/5 border-red-500/20",
  warning: "bg-amber-500/5 border-amber-500/20",
};

const iconStyles = {
  default: "bg-primary/10 text-primary",
  success: "bg-emerald-500/10 text-emerald-500",
  danger: "bg-red-500/10 text-red-500",
  warning: "bg-amber-500/10 text-amber-500",
};

const valueStyles = {
  default: "text-foreground",
  success: "text-emerald-500",
  danger: "text-red-500",
  warning: "text-amber-500",
};

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = "default",
}: StatCardProps) {
  return (
    <div
      className={`rounded-xl border p-5 flex items-start gap-4 ${variantStyles[variant]}`}
    >
      <div className={`p-2.5 rounded-lg ${iconStyles[variant]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
          {title}
        </p>
        <p className={`text-2xl font-bold font-mono ${valueStyles[variant]}`}>
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
