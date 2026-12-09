import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Minus, Plus } from 'lucide-react';

export default function MindMapCanvas({
  mindMap,
  editable = false,
  selectedBranchId,
  onSelectSubtopic,
}) {
  const [zoom, setZoom] = useState(1);
  const [collapsedBranches, setCollapsedBranches] = useState({});
  const [activeNote, setActiveNote] = useState(null);

  if (!mindMap) return null;

  const toggleBranch = (branchId) => {
    setCollapsedBranches((prev) => ({
      ...prev,
      [branchId]: !prev[branchId],
    }));
  };

  return (
    <div className="relative rounded-2xl border border-[#E3E5E8] dot-grid-bg overflow-hidden min-h-[460px] flex flex-col justify-between">
      <div
        className="flex-1 p-6 sm:p-9 flex flex-col items-center justify-center transition-transform duration-200 origin-center"
        style={{ transform: `scale(${zoom})` }}
      >
        {/* Central Root Node — NotebookLM Ink Charcoal */}
        <div className="relative z-10 bg-[#1F1F1F] text-white px-6 py-3.5 rounded-2xl text-center max-w-md shadow-sm">
          <div className="text-[10px] font-medium uppercase tracking-widest text-[#C4C7C5]">
            Concept Map
          </div>
          <h3 className="text-base sm:text-lg font-semibold leading-snug mt-0.5">
            {mindMap.centerTitle}
          </h3>
          <p className="text-xs text-[#C4C7C5] mt-0.5">{mindMap.subtitle}</p>
        </div>

        <div className="w-px h-7 bg-[#D2D5DB]" />
        <div className="w-3/4 max-w-3xl h-px bg-[#D2D5DB] hidden md:block" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-4xl mt-4 md:mt-5">
          {mindMap.branches.map((branch) => {
            const isCollapsed = !!collapsedBranches[branch.id];
            const isSelected = selectedBranchId === branch.id;
            return (
              <div
                key={branch.id}
                className={`bg-white rounded-2xl border p-4 transition-all ${
                  isSelected
                    ? 'border-[#1A73E8] ring-2 ring-[#D3E3FD]'
                    : 'border-[#E3E5E8] hover:border-[#C4C7C5]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F1F3F4]">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: branch.color || '#1A73E8' }}
                    />
                    <h4 className="font-semibold text-sm text-[#1F1F1F]">{branch.title}</h4>
                    <span className="text-[11px] text-[#747775]">
                      {branch.subtopics.length}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleBranch(branch.id)}
                    className="p-1 rounded-lg text-[#5F6368] hover:bg-[#F1F3F4] transition-colors"
                    title={isCollapsed ? 'Expand' : 'Collapse'}
                  >
                    {isCollapsed ? <Plus className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {!isCollapsed && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {branch.subtopics.map((sub) => {
                      const isNoteActive = activeNote?.id === sub.id;
                      return (
                        <button
                          key={sub.id}
                          onClick={() => {
                            setActiveNote({ ...sub, branchTitle: branch.title, color: branch.color });
                            if (onSelectSubtopic) onSelectSubtopic(branch, sub);
                          }}
                          className={`text-left px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                            isNoteActive
                              ? 'bg-[#E8F0FE] text-[#1967D2] border-[#1A73E8]'
                              : 'bg-[#F8F9FA] text-[#1F1F1F] border-[#E3E5E8] hover:bg-[#F1F3F4]'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Floating Bar */}
      <div className="px-4 py-2.5 bg-white/95 border-t border-[#E3E5E8] flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-[#444746]">
          {activeNote ? (
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: activeNote.color || '#1A73E8' }}
              />
              <span className="font-semibold text-[#1F1F1F]">{activeNote.label}:</span>
              <span>{activeNote.note}</span>
            </div>
          ) : (
            <span>
              {editable
                ? 'Select any concept node to inspect its NCERT note.'
                : 'Click any concept chip above to view its NCERT formula or note.'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 bg-[#F8F9FA] border border-[#E3E5E8] rounded-full px-1.5 py-0.5">
          <button
            onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(2)))}
            className="p-1.5 rounded-full text-[#444746] hover:bg-white transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="px-2 text-[11px] font-medium text-[#1F1F1F] min-w-[42px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(1.3, +(z + 0.1).toFixed(2)))}
            className="p-1.5 rounded-full text-[#444746] hover:bg-white transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-1.5 rounded-full text-[#444746] hover:bg-white transition-colors"
            title="Reset Zoom"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
