import React, { useState } from 'react';
import { Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { SubjectBadge } from '../../components/common/Badges';

export default function BookmarksPage({
  bookmarks,
  onRemoveBookmark,
  onOpenChapter,
  onOpenAiTool,
}) {
  const [typeFilter, setTypeFilter] = useState('All');
  const [classFilter, setClassFilter] = useState('All');
  const [subjectFilter, setSubjectFilter] = useState('All');

  const filtered = bookmarks.filter((b) => {
    if (typeFilter !== 'All' && b.type !== typeFilter) return false;
    if (classFilter !== 'All' && b.classLevel !== classFilter) return false;
    if (subjectFilter !== 'All' && b.subject !== subjectFilter) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div>
        <span className="text-xs text-[#747775]">{bookmarks.length} Saved Items</span>
        <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1F1F1F]">
          Saved Notes & Mind Maps
        </h1>
      </div>

      <div className="bg-white rounded-2xl border border-[#E3E5E8] p-3 flex flex-wrap items-center gap-2.5">
        {['All', 'Mind Map', 'Concept'].map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              typeFilter === t ? 'bg-[#1F1F1F] text-white' : 'bg-[#F8F9FA] text-[#444746]'
            }`}
          >
            {t}
          </button>
        ))}
        <span className="text-[#E3E5E8]">|</span>
        {['All', 'Class 10', 'Class 9'].map((c) => (
          <button
            key={c}
            onClick={() => setClassFilter(c)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              classFilter === c ? 'bg-[#D3E3FD] text-[#041E49]' : 'bg-[#F8F9FA] text-[#444746]'
            }`}
          >
            {c}
          </button>
        ))}
        <span className="text-[#E3E5E8]">|</span>
        {['All', 'Mathematics', 'Science'].map((s) => (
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
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E3E5E8] p-12 text-center space-y-2">
          <Bookmark className="w-7 h-7 text-[#747775] mx-auto" />
          <h3 className="font-medium text-[#1F1F1F]">No saved items match your filter</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-[#E3E5E8] p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F1F3F4] text-[#444746]">
                      {item.type}
                    </span>
                    <SubjectBadge subject={item.subject} />
                    <span className="text-[11px] text-[#747775]">{item.classLevel}</span>
                  </div>
                  <button
                    onClick={() => onRemoveBookmark(item.id)}
                    className="p-1.5 rounded-full text-[#747775] hover:text-[#C5221F] hover:bg-[#FCE8E6]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h3 className="font-editorial text-lg font-medium text-[#1F1F1F]">{item.title}</h3>
                <p className="text-xs text-[#444746]">{item.subtitle}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#F1F3F4]">
                <span className="text-[11px] text-[#747775]">{item.readTime}</span>
                <button
                  onClick={() =>
                    item.type === 'Mind Map'
                      ? onOpenAiTool('mindmap', item.chapterId)
                      : onOpenChapter(item.chapterId)
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8] hover:underline"
                >
                  Open <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
