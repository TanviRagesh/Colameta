import React, { useState } from 'react';
import { Eye, Trash2, CheckCircle2, Plus, X } from 'lucide-react';
import { StatusBadge, SubjectBadge } from '../../components/common/Badges';

export default function TeachingResources({
  resources,
  searchQuery,
  onToggleStatus,
  onDeleteResource,
  onNavigate,
}) {
  const [classFilter, setClassFilter] = useState('All');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [previewItem, setPreviewItem] = useState(null);

  const filtered = resources.filter((r) => {
    if (classFilter !== 'All' && r.classLevel !== classFilter) return false;
    if (subjectFilter !== 'All' && r.subject !== subjectFilter) return false;
    if (statusFilter !== 'All' && r.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        r.title.toLowerCase().includes(q) ||
        r.chapter.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-[#747775]">Repository</span>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
            Teaching Resources
          </h1>
        </div>
        <button
          onClick={() => onNavigate('material-gen')}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1F1F1F] hover:bg-[#333333] text-white text-xs font-medium"
        >
          <Plus className="w-4 h-4" />
          New Material
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#E3E5E8] p-3 flex flex-wrap items-center gap-2.5">
        {['All', 'Class 9', 'Class 10'].map((c) => (
          <button
            key={c}
            onClick={() => setClassFilter(c)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              classFilter === c ? 'bg-[#1F1F1F] text-white' : 'bg-[#F8F9FA] text-[#444746]'
            }`}
          >
            {c}
          </button>
        ))}
        <span className="text-[#E3E5E8]">|</span>
        {['All', 'Science', 'Mathematics'].map((s) => (
          <button
            key={s}
            onClick={() => setSubjectFilter(s)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              subjectFilter === s ? 'bg-[#E4F7FB] text-[#007B83]' : 'bg-[#F8F9FA] text-[#444746]'
            }`}
          >
            {s}
          </button>
        ))}
        <span className="text-[#E3E5E8]">|</span>
        {['All', 'Published', 'Draft'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              statusFilter === st ? 'bg-[#D3E3FD] text-[#041E49]' : 'bg-[#F8F9FA] text-[#444746]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-[#E3E5E8] divide-y divide-[#F1F3F4]">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-[#747775]">
            No teaching resources match your filters.
          </div>
        ) : (
          filtered.map((res) => (
            <div
              key={res.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8F9FA] transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F1F3F4] text-[#444746]">
                    {res.type}
                  </span>
                  <SubjectBadge subject={res.subject} />
                  <span className="text-[11px] text-[#747775]">{res.classLevel}</span>
                </div>
                <h3 className="text-sm sm:text-base font-medium text-[#1F1F1F]">{res.title}</h3>
                <p className="text-xs text-[#747775]">
                  {res.chapter} • Updated {res.updatedAt}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <StatusBadge status={res.status} />
                <button
                  onClick={() => setPreviewItem(res)}
                  className="p-2 rounded-full border border-[#E3E5E8] text-[#444746] hover:bg-white hover:text-[#1A73E8]"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onToggleStatus(res.id)}
                  className="p-2 rounded-full border border-[#E3E5E8] text-[#444746] hover:bg-white hover:text-[#137333]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onDeleteResource(res.id)}
                  className="p-2 rounded-full border border-[#E3E5E8] text-[#444746] hover:bg-[#FCE8E6] hover:text-[#C5221F]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {previewItem && (
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E3E5E8] max-w-lg w-full p-6 shadow-lg space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-medium text-[#1A73E8]">{previewItem.type}</span>
                <h3 className="font-editorial text-xl font-medium text-[#1F1F1F] mt-0.5">
                  {previewItem.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-1.5 rounded-full hover:bg-[#F1F3F4]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-[#444746] space-y-2 bg-[#F8F9FA] p-4 rounded-2xl border border-[#E3E5E8]">
              <p>
                <strong>Class & Subject:</strong> {previewItem.classLevel} • {previewItem.subject}
              </p>
              <p>
                <strong>Chapter:</strong> {previewItem.chapter}
              </p>
              <p>
                <strong>Summary:</strong> {previewItem.summary}
              </p>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setPreviewItem(null)}
                className="px-5 py-2 rounded-full bg-[#1F1F1F] text-white text-xs font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
