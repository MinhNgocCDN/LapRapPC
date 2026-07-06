/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PCPart, AssemblyStep } from '../types';
import { Package, HelpCircle, HardDrive, Cpu, Settings, Disc, ShieldAlert } from 'lucide-react';

interface PartsBinProps {
  currentStep: AssemblyStep | null;
  partsList: PCPart[];
  installedParts: string[];
  activeModuleId: string;
}

export default function PartsBin({
  currentStep,
  partsList,
  installedParts,
  activeModuleId,
}: PartsBinProps) {
  // Filter parts that belong to the active module
  // Or display a generic list related to the active module's steps
  const modulePartIds = partsList.map((p) => p.id);

  const getIconForPart = (id: string) => {
    if (id.includes('cpu')) return <Cpu className="h-5 w-5 text-sky-400" />;
    if (id.includes('fan') || id.includes('paste')) return <Settings className="h-5 w-5 text-indigo-400 animate-spin-slow" />;
    if (id.includes('ram')) return <Package className="h-5 w-5 text-amber-400" />;
    if (id.includes('psu')) return <Settings className="h-5 w-5 text-rose-400" />;
    if (id.includes('motherboard')) return <Cpu className="h-5 w-5 text-emerald-400" />;
    if (id.includes('gpu')) return <Cpu className="h-5 w-5 text-purple-400" />;
    if (id.includes('wifi')) return <Settings className="h-5 w-5 text-cyan-400" />;
    if (id.includes('hdd') || id.includes('ssd')) return <HardDrive className="h-5 w-5 text-teal-400" />;
    return <Package className="h-5 w-5 text-zinc-400" />;
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl" id="parts-bin">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Package className="h-4 w-4 text-indigo-400" />
            Khay Linh Kiện (Parts Tray)
          </h3>
          <p className="text-[11px] text-zinc-400">
            Linh kiện cần thiết cho phân hệ lắp ráp hiện tại
          </p>
        </div>
        <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-[10px] font-mono font-semibold text-zinc-400 border border-zinc-800">
          Mã mô-đun: {activeModuleId.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3" id="parts-grid">
        {partsList.map((part) => {
          const isNeededNow = currentStep && currentStep.partId === part.id;
          const isAlreadyInstalled = installedParts.includes(part.id);

          return (
            <div
              key={part.id}
              className={`rounded-xl border p-3.5 transition-all relative flex flex-col justify-between ${
                isNeededNow
                  ? 'bg-indigo-600/10 border-indigo-500 shadow-lg shadow-indigo-600/10 ring-2 ring-indigo-500/25'
                  : isAlreadyInstalled
                  ? 'bg-zinc-900/40 border-zinc-900/80 opacity-65 text-zinc-500'
                  : 'bg-zinc-900/25 border-zinc-850 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900/40'
              }`}
            >
              {/* Highlight Overlay for Current Need */}
              {isNeededNow && (
                <div className="absolute top-2 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </div>
              )}

              {/* Installed Check Indicator */}
              {isAlreadyInstalled && (
                <span className="absolute top-2 right-2 text-[10px] font-bold text-emerald-500 uppercase tracking-wider bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/25">
                  Đã lắp
                </span>
              )}

              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg border ${
                  isNeededNow 
                    ? 'bg-indigo-600/15 border-indigo-500/30' 
                    : isAlreadyInstalled 
                    ? 'bg-zinc-950 border-zinc-900' 
                    : 'bg-zinc-900 border-zinc-800'
                }`}>
                  {getIconForPart(part.id)}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[9px] font-mono uppercase text-zinc-500 font-semibold block mb-0.5">
                    {part.category}
                  </span>
                  <h4 className="text-xs font-bold text-white leading-snug line-clamp-2">
                    {part.name}
                  </h4>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-900/60 flex flex-col gap-1 text-[11px]">
                <p className="text-zinc-400 line-clamp-2 leading-relaxed">
                  {part.description}
                </p>
                <div className="mt-1 font-mono text-[10px] text-zinc-500 flex flex-col gap-0.5 border-t border-zinc-900/40 pt-1">
                  <span className="text-zinc-400 uppercase tracking-wider font-semibold text-[8px]">Thông số kỹ thuật:</span>
                  <span className="text-indigo-300 line-clamp-2">{part.specification}</span>
                </div>
              </div>

              {/* Action Button helper */}
              {isNeededNow && (
                <div className="mt-3 text-center">
                  <span className="inline-block w-full text-center bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-1 px-2 rounded-lg text-[10px] uppercase tracking-wider transition-all shadow-md shadow-indigo-600/10 animate-bounce">
                    CLICK VÀO VÙNG KHỚP LẮP RÁP 🎴
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
