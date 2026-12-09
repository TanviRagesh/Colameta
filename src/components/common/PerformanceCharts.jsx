import React from 'react';

export function WeeklyStudyChart({ data }) {
  const maxMinutes = Math.max(...data.map((d) => d.minutes), 90);

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-2 h-44 pt-4">
        {data.map((item) => {
          const heightPct = Math.round((item.minutes / maxMinutes) * 100);
          return (
            <div key={item.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
              <div className="text-[11px] font-semibold text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity">
                {item.minutes}m
              </div>
              <div className="w-full max-w-[36px] bg-[#F0F3FF] rounded-t-lg h-full flex items-end overflow-hidden">
                <div
                  className="w-full bg-[#2563EB] group-hover:bg-[#004AC6] rounded-t-lg transition-all duration-300"
                  style={{ height: `${heightPct}%` }}
                />
              </div>
              <span className="text-xs font-medium text-[#434655]">{item.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MasteryRing({ percentage, label, sublabel }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-24 h-24 shrink-0">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#DEE8FF"
            strokeWidth="10"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#2563EB"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-[#111C2D]">{percentage}%</span>
        </div>
      </div>
      <div>
        <div className="text-sm font-semibold text-[#111C2D]">{label}</div>
        <div className="text-xs text-[#434655] mt-0.5">{sublabel}</div>
      </div>
    </div>
  );
}
