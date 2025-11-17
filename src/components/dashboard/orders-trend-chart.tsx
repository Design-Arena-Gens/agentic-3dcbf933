"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from "recharts";
import type {
  NameType,
  ValueType,
  Payload,
} from "recharts/types/component/DefaultTooltipContent";
import { cn } from "@/lib/utils";

type OrdersTrendPoint = {
  day: string;
  fulfilled: number;
  pending: number;
};

interface OrdersTrendChartProps {
  data: OrdersTrendPoint[];
  className?: string;
}

type ChartTooltipProps = TooltipProps<ValueType, NameType> & {
  payload?: Payload<ValueType, NameType>[];
  label?: string | number;
};

function OrdersTooltip(props: ChartTooltipProps) {
  const { active, payload, label } = props;
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const fulfilled = payload.find((item) => item.dataKey === "fulfilled");
  const pending = payload.find((item) => item.dataKey === "pending");

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-lg">
      <p className="font-semibold text-slate-900">{label}</p>
      <div className="mt-2 space-y-1">
        {fulfilled && (
          <p className="flex items-center justify-between gap-6 text-slate-600">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Fulfilled
            </span>
            <span className="font-semibold text-slate-900">
              {Number(fulfilled.value).toLocaleString()}
            </span>
          </p>
        )}
        {pending && (
          <p className="flex items-center justify-between gap-6 text-slate-600">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              Pending
            </span>
            <span className="font-semibold text-slate-900">
              {Number(pending.value).toLocaleString()}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

export function OrdersTrendChart({
  data,
  className,
}: OrdersTrendChartProps) {
  return (
    <div className={cn("h-[260px] w-full", className)}>
      <ResponsiveContainer>
        <BarChart data={data} barSize={22}>
          <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="4 4" />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748B", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748B", fontSize: 12 }}
          />
          <Tooltip content={<OrdersTooltip />} cursor={{ fill: "rgba(148, 163, 184, 0.1)" }} />
          <Bar dataKey="fulfilled" stackId="orders" fill="#10b981" radius={[6, 6, 0, 0]} />
          <Bar dataKey="pending" stackId="orders" fill="#f59e0b" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
