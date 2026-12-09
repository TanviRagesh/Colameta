import React from 'react';

export function StatusBadge({ status }) {
  const styles = {
    Completed: 'bg-[#E6F4EA] text-[#137333]',
    Published: 'bg-[#E6F4EA] text-[#137333]',
    'In Progress': 'bg-[#E8F0FE] text-[#1967D2]',
    Draft: 'bg-[#FEF7E0] text-[#B06000]',
    'Not Started': 'bg-[#F1F3F4] text-[#5F6368]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
        styles[status] || styles['Not Started']
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === 'Completed' || status === 'Published'
            ? 'bg-[#1E8E3E]'
            : status === 'In Progress'
            ? 'bg-[#1A73E8]'
            : status === 'Draft'
            ? 'bg-[#F9AB00]'
            : 'bg-[#80868B]'
        }`}
      />
      {status}
    </span>
  );
}

export function SubjectBadge({ subject }) {
  const isMath = subject === 'Mathematics';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
        isMath ? 'bg-[#E8F0FE] text-[#1967D2]' : 'bg-[#E4F7FB] text-[#007B83]'
      }`}
    >
      {subject}
    </span>
  );
}
