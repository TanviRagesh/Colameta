import React from 'react';
import {
  Plus,
  FileText,
  BrainCircuit,
  ClipboardList,
  BookMarked,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { StatusBadge, SubjectBadge } from '../../components/common/Badges';

export default function TeacherDashboard({ teacher, resources, onNavigate }) {
  const publishedCount = resources.filter((r) => r.status === 'Published').length;
  const draftCount = resources.filter((r) => r.status === 'Draft').length;
  const mindMapCount = resources.filter((r) => r.type === 'Mind Map').length;

  const kpis = [
    { label: 'Resources', value: resources.length, icon: BookMarked, bg: 'bg-[#E8F0FE] text-[#1967D2]' },
    { label: 'Mind Maps', value: mindMapCount, icon: BrainCircuit, bg: 'bg-[#E4F7FB] text-[#007B83]' },
    { label: 'Published', value: publishedCount, icon: CheckCircle2, bg: 'bg-[#E6F4EA] text-[#137333]' },
    { label: 'Drafts', value: draftCount, icon: Clock, bg: 'bg-[#FEF7E0] text-[#B06000]' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Editorial Header */}
      <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-[#747775]">
            {teacher.designation} • {teacher.school}
          </span>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F] mt-0.5">
            Welcome, {teacher.name}
          </h1>
          <p className="text-xs text-[#444746] mt-1">
            Create teaching notes, mind maps, CBSE question papers, and assignments.
          </p>
        </div>

        <button
          onClick={() => onNavigate('material-gen')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium shrink-0"
        >
          <Plus className="w-4 h-4" />
          New Teaching Material
        </button>
      </div>

      {/* 4 Minimal KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white rounded-3xl border border-[#E3E5E8] p-5 flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-xs text-[#747775]">{kpi.label}</div>
                <div className="text-2xl font-semibold text-[#1F1F1F] mt-1">{kpi.value}</div>
              </div>
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${kpi.bg}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Studio Generators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => onNavigate('material-gen')}
          className="bg-white rounded-3xl border border-[#E3E5E8] p-6 text-left hover:border-[#C4C7C5] transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-editorial text-lg font-medium text-[#1F1F1F] group-hover:text-[#1A73E8]">
            Material & Mind Map Studio
          </h3>
          <p className="text-xs text-[#444746] leading-relaxed">
            Pick class, subject & chapter to generate bilingual lesson notes and concept maps.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8]">
            Open Studio <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>

        <button
          onClick={() => onNavigate('question-paper')}
          className="bg-white rounded-3xl border border-[#E3E5E8] p-6 text-left hover:border-[#C4C7C5] transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#E4F7FB] text-[#007B83] flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-editorial text-lg font-medium text-[#1F1F1F] group-hover:text-[#007B83]">
            Question Paper Builder
          </h3>
          <p className="text-xs text-[#444746] leading-relaxed">
            Filter by difficulty and question type to assemble printable CBSE test papers.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#007B83]">
            Build Paper <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>

        <button
          onClick={() => onNavigate('assignment-creator')}
          className="bg-white rounded-3xl border border-[#E3E5E8] p-6 text-left hover:border-[#C4C7C5] transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#E6F4EA] text-[#137333] flex items-center justify-center">
            <ClipboardList className="w-5 h-5" />
          </div>
          <h3 className="font-editorial text-lg font-medium text-[#1F1F1F] group-hover:text-[#137333]">
            Assignment Creator
          </h3>
          <p className="text-xs text-[#444746] leading-relaxed">
            Create structured class assignments with chapter tags and due dates.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#137333]">
            Create Assignment <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>

      {/* Recent Resources */}
      <div className="bg-white rounded-3xl border border-[#E3E5E8] p-6 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#1F1F1F]">Recent Teaching Resources</h2>
            <p className="text-[11px] text-[#747775]">
              Content repository only — individual student performance data is not accessible here.
            </p>
          </div>
          <button
            onClick={() => onNavigate('resources')}
            className="text-xs font-medium text-[#1A73E8] hover:underline"
          >
            View all →
          </button>
        </div>

        <div className="divide-y divide-[#F1F3F4]">
          {resources.slice(0, 5).map((res) => (
            <div
              key={res.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F1F3F4] text-[#444746]">
                    {res.type}
                  </span>
                  <SubjectBadge subject={res.subject} />
                  <span className="text-[11px] text-[#747775]">{res.classLevel}</span>
                </div>
                <div className="text-sm font-medium text-[#1F1F1F] truncate">{res.title}</div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <StatusBadge status={res.status} />
                <button
                  onClick={() => onNavigate('resources')}
                  className="text-xs font-medium text-[#1A73E8] hover:underline"
                >
                  Open
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
