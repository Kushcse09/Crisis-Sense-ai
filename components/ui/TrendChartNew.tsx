"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { cn } from "@/lib/utils";

interface TrendChartNewProps {
  data: Array<{ name: string; value: number; secondary?: number }>;
  className?: string;
  showArea?: boolean;
  color?: "pink" | "cyan" | "green" | "purple";
}

const TrendChartNew = ({ data, className, showArea = true, color = "pink" }: TrendChartNewProps) => {
  const colors = {
    pink: "#ff3399",
    cyan: "#00d4ff",
    green: "#00ff00",
    purple: "#9933ff",
  };

  const gradientId = `gradient-${color}`;

  return (
    <div className={cn("w-full h-64", className)}>
      <ResponsiveContainer width="100%" height="100%">
        {showArea ? (
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors[color]} stopOpacity={0.4} />
                <stop offset="95%" stopColor={colors[color]} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(240 5% 55%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(240 5% 55%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(240 10% 6%)",
                border: "1px solid hsl(240 10% 18%)",
                borderRadius: "8px",
                color: "hsl(0 0% 95%)",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={colors[color]}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
            />
            {data[0]?.secondary !== undefined && (
              <Area
                type="monotone"
                dataKey="secondary"
                stroke={colors.cyan}
                strokeWidth={2}
                fillOpacity={0.3}
                fill={colors.cyan}
              />
            )}
          </AreaChart>
        ) : (
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(240 5% 55%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(240 5% 55%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(240 10% 6%)",
                border: "1px solid hsl(240 10% 18%)",
                borderRadius: "8px",
                color: "hsl(0 0% 95%)",
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={colors[color]}
              strokeWidth={2}
              dot={{ fill: colors[color], strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: colors[color] }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export { TrendChartNew };
