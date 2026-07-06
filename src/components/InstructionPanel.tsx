/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AssemblyStep } from '../types';
import { TUTORIAL_MODULES } from '../data/componentsData';
import { BookOpen, CheckCircle, Circle, Info, HelpCircle } from 'lucide-react';

interface InstructionPanelProps {
  steps: AssemblyStep[];
  currentStepIndex: number;
  activeModuleId: string;
  setActiveModule: (moduleId: any) => void;
  partsInfo: any[];
}

export default function InstructionPanel({
  steps,
  currentStepIndex,
  activeModuleId,
  setActiveModule,
  partsInfo,
}: InstructionPanelProps) {
  const currentStep = steps[currentStepIndex];
  const activePart = currentStep ? partsInfo.find((p) => p.id === currentStep.partId) : null;

  // Filter steps by active module
  const moduleSteps = steps.filter((s) => s.module === activeModuleId);

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl h-full" id="instruction-panel">
      {/* Module Navigation Tabs */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3 flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Danh sách phân hệ</span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {TUTORIAL_MODULES.map((mod) => {
            // Count completed steps in this module
            const total = steps.filter((s) => s.module === mod.id).length;
            const completed = steps.filter((s) => s.module === mod.id && s.completed).length;
            const isActive = activeModuleId === mod.id;
            const isFinished = completed === total && total > 0;

            return (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                className={`flex flex-col text-left p-2.5 rounded-xl border transition-all relative overflow-hidden ${
                  isActive
                    ? 'bg-indigo-600/10 border-indigo-500/50 text-white shadow-lg shadow-indigo-500/5'
                    : isFinished
                    ? 'bg-emerald-950/10 border-emerald-900/30 text-emerald-400'
                    : 'bg-zinc-900/30 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-900/50'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-tight text-zinc-500 block mb-1">
                  Mô-đun {mod.id === 'motherboard' ? '1' : mod.id === 'psu_case' ? '2' : mod.id === 'adapters' ? '3' : mod.id === 'drives' ? '4' : mod.id === 'internal_cables' ? '5' : '6'}
                </span>
                <span className="text-xs font-bold line-clamp-1">{mod.name}</span>
                
                {/* Micro progress bar at bottom of card */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-900">
                  <div
                    className={`h-full transition-all duration-300 ${isFinished ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                    style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Steps List for the active module */}
      <div className="flex-1 border-t border-zinc-900 pt-4 overflow-y-auto max-h-[220px]">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
          Trình tự các bước lắp ráp
        </h4>
        <div className="space-y-2">
          {moduleSteps.map((step) => {
            const isStepActive = currentStep && currentStep.id === step.id;
            
            return (
              <div
                key={step.id}
                className={`flex items-start gap-3 p-2.5 rounded-lg border text-xs transition-all ${
                  isStepActive
                    ? 'bg-indigo-950/30 border-indigo-500/30 text-white shadow-sm ring-1 ring-indigo-500/15'
                    : step.completed
                    ? 'bg-zinc-900/10 border-zinc-900 text-zinc-500'
                    : 'bg-transparent border-transparent text-zinc-600'
                }`}
              >
                {step.completed ? (
                  <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <Circle className={`h-4 w-4 flex-shrink-0 mt-0.5 ${isStepActive ? 'text-indigo-400 animate-pulse' : 'text-zinc-700'}`} />
                )}
                <div className="flex-1">
                  <p className={`font-semibold ${isStepActive ? 'text-indigo-300' : ''}`}>{step.title}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Step Detailed Information Card */}
      {currentStep ? (
        <div className="bg-zinc-900/60 rounded-xl border border-zinc-850 p-4 mt-auto">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold mb-2">
            <Info className="h-4 w-4 flex-shrink-0" />
            <span>Mục tiêu lắp ráp hiện tại</span>
          </div>
          <h2 className="text-base font-bold text-white mb-2 leading-tight">
            {currentStep.title}
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed mb-3">
            {currentStep.description}
          </p>

          <div className="bg-zinc-950/80 p-3 rounded-lg border border-zinc-800 text-[11px] leading-relaxed">
            <p className="text-zinc-500 font-semibold mb-1 uppercase tracking-wider text-[9px] flex items-center gap-1">
              <HelpCircle className="h-3 w-3 text-amber-500" />
              <span>Gợi ý kỹ thuật</span>
            </p>
            <p className="text-zinc-300">{currentStep.hint}</p>
          </div>

          {activePart && (
            <div className="mt-3 pt-3 border-t border-zinc-800 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-zinc-800 border border-zinc-750 flex items-center justify-center text-zinc-400 font-mono text-xs font-bold">
                {activePart.id === 'cpu' ? 'CPU' : activePart.id.substring(0, 3).toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-white">{activePart.name}</p>
                <p className="text-[10px] text-zinc-500 font-mono line-clamp-1">{activePart.specification}</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-zinc-900/20 rounded-xl border border-zinc-800/40 p-5 text-center mt-auto">
          <p className="text-xs text-zinc-500 font-semibold mb-1">MÔ-ĐUN HOÀN TẤT 🎉</p>
          <p className="text-xs text-zinc-400">
            Bạn đã hoàn thành xuất sắc tất cả các bước trong phân hệ này. Hãy bấm chọn một mô-đun khác ở trên để tiếp tục hành trình!
          </p>
        </div>
      )}
    </div>
  );
}
