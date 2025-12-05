'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface TrendChartProps {
  forecast: number[];
}

export default function TrendChart({ forecast }: TrendChartProps) {
  const data = forecast.map((value, index) => ({
    day: `Day ${index + 1}`,
    risk: value,
  }));

  return (
    <div className="w-full h-64 bg-gray-900/50 rounded-lg p-4 border border-neon-blue/30">
      <h3 className="text-lg font-semibold mb-4 text-neon-blue">7-Day Forecast</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff0080" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ff0080" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="day" stroke="#888" />
          <YAxis stroke="#888" domain={[0, 100]} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1a1a', 
              border: '1px solid #ff0080',
              borderRadius: '8px',
            }}
          />
          <Area 
            type="monotone" 
            dataKey="risk" 
            stroke="#ff0080" 
            strokeWidth={2}
            fill="url(#riskGradient)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
