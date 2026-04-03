import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: "up" | "down";
  trendValue?: string;
}

export default function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  trendValue,
}: StatsCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100">
          <Icon className="h-5 w-5 text-indigo-600" />
        </div>
      </div>

      <div className="mt-3">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>

      <div className="mt-2 flex items-center gap-2">
        {trend && trendValue && (
          <span
            className={`inline-flex items-center gap-1 text-sm font-medium ${
              trend === "up" ? "text-green-600" : "text-red-600"
            }`}
          >
            {trend === "up" ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            {trendValue}
          </span>
        )}
        {description && (
          <p className="text-sm text-gray-500">{description}</p>
        )}
      </div>
    </div>
  );
}
