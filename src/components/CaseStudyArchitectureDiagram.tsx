"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ArchitectureStage } from "@/data/portfolio";

interface CaseStudyArchitectureDiagramProps {
  stages: ArchitectureStage[];
}

export function CaseStudyArchitectureDiagram({
  stages,
}: CaseStudyArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState(stages[0]?.id ?? "");
  const active = stages.find((s) => s.id === selectedId) ?? stages[0];

  if (!active) return null;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          Interactive Pipeline Diagram — Select a stage to inspect
        </span>
        <span className="font-mono text-[11px] text-blue-400">
          {stages.length} Stages
        </span>
      </div>

      {/* Stage Nodes */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, idx) => {
          const isSelected = stage.id === active.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              className={`group relative rounded-lg border p-3.5 text-left transition-colors ${
                isSelected
                  ? "border-blue-500/70 bg-blue-500/10"
                  : "border-zinc-800 bg-[#111114] hover:border-zinc-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    isSelected ? "text-blue-400" : "text-zinc-400"
                  }`}
                >
                  {stage.label}
                </span>
                {idx < stages.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-600" />
                )}
              </div>
              <p className="mt-1.5 text-xs font-medium text-zinc-100">
                {stage.component}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Inspector */}
      <div className="mt-4 rounded-lg border border-zinc-800 bg-[#111114] p-4">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-blue-400">{active.label}</span>
          <span className="text-zinc-600">/</span>
          <span className="font-medium text-zinc-200">{active.component}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          {active.detail}
        </p>
      </div>
    </div>
  );
}
