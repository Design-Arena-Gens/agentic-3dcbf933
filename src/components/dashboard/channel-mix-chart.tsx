"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
} from "recharts";
import type {
  NameType,
  ValueType,
  Payload,
} from "recharts/types/component/DefaultTooltipContent";
import { cn } from "@/lib/utils";

type ChannelDatum = {
  channel: string;
  revenue: number;
  color: string;
};

interface ChannelMixChartProps {
  data: ChannelDatum[];
  className?: string;
}

type ChartTooltipProps = TooltipProps<ValueType, NameType> & {
  payload?: Payload<ValueType, NameType>[];
};

function ChannelTooltip(props: ChartTooltipProps) {
  const { active, payload } = props;
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const item = payload[0];
  const value = Number(item.value) ?? 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-lg">
      <p className="font-semibold text-slate-900">{item.name}</p>
      <p className="mt-1 text-slate-600">${value.toLocaleString()}</p>
    </div>
  );
}

export function ChannelMixChart({ data, className }: ChannelMixChartProps) {
  const total = data.reduce((sum, item) => sum + item.revenue, 0);

  return (
    <div className={cn("h-[260px] w-full", className)}>
      <ResponsiveContainer>
        <PieChart>
          <Tooltip content={<ChannelTooltip />} />
          <Pie
            data={data}
            dataKey="revenue"
            nameKey="channel"
            cx="50%"
            cy="50%"
            outerRadius={80}
            innerRadius={48}
            paddingAngle={8}
            startAngle={90}
            endAngle={-270}
            cornerRadius={6}
          >
            {data.map((entry) => (
              <Cell key={entry.channel} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-600">
        {data.map((entry) => (
          <div key={entry.channel} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="font-medium text-slate-800">{entry.channel}</span>
            <span className="text-slate-500">
              {Math.round((entry.revenue / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
