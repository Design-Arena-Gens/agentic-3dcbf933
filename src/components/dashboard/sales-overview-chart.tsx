"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import type {
  ValueType,
  NameType,
  Payload,
} from "recharts/types/component/DefaultTooltipContent";

type SalesDataPoint = {
  month: string;
  current: number;
  previous: number;
};

interface SalesOverviewChartProps {
  data: SalesDataPoint[];
  className?: string;
}

const chartMargin = { top: 10, right: 16, left: -22, bottom: 0 };

type ChartTooltipProps = TooltipProps<ValueType, NameType> & {
  payload?: Payload<ValueType, NameType>[];
  label?: string | number;
};

function SalesTooltip(props: ChartTooltipProps) {
  const { active, payload, label } = props;
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const current = payload.find((item) => item.dataKey === "current");
  const previous = payload.find((item) => item.dataKey === "previous");

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <div className="mt-2 space-y-1 text-sm">
        {current && (
          <p className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Current
            </span>
            <span className="font-semibold text-slate-900">
              ${Number(current.value).toLocaleString()}
            </span>
          </p>
        )}
        {previous && (
          <p className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-slate-300" />
              Previous
            </span>
            <span className="font-semibold text-slate-700">
              ${Number(previous.value).toLocaleString()}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

export function SalesOverviewChart({
  data,
  className,
}: SalesOverviewChartProps) {
  return (
    <div className={cn("h-[300px] w-full", className)}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={chartMargin}>
          <defs>
            <linearGradient id="salesCurrent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="salesPrevious" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#64748B", fontSize: 12 }}
            padding={{ left: 8, right: 8 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#64748B", fontSize: 12 }}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip content={<SalesTooltip />} />
          <Area
            type="monotone"
            dataKey="previous"
            stroke="#94a3b8"
            strokeWidth={2}
            fill="url(#salesPrevious)"
          />
          <Area
            type="monotone"
            dataKey="current"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#salesCurrent)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
