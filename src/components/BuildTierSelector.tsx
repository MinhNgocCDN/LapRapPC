/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FreeBuildComponent } from '../types';
import { sfx } from '../lib/sound';
import {
  Cpu,
  Tv,
  CheckCircle2,
  AlertTriangle,
  Flame,
  DollarSign,
  TrendingUp,
  RotateCcw,
  Play,
  Monitor,
  Terminal,
  X,
  Gauge
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BuildTierSelectorProps {
  components: FreeBuildComponent[];
}

export default function BuildTierSelector({ components }: BuildTierSelectorProps) {
  // User's active selections
  const [selected, setSelected] = useState<{ [key: string]: FreeBuildComponent | null }>({
    cpu: null,
    motherboard: null,
    ram: null,
    gpu: null,
    storage: null,
    cooler: null,
    psu: null,
    case: null,
  });

  // Emulator state
  const [bootState, setBootState] = useState<'idle' | 'testing' | 'success' | 'failed'>('idle');
  const [diagnostics, setDiagnostics] = useState<string[]>([]);
  const [bootLogs, setBootLogs] = useState<string[]>([]);

  // Select a component
  const handleSelectComponent = (category: string, comp: FreeBuildComponent) => {
    sfx.playClick();
    setSelected((prev) => ({
      ...prev,
      [category]: comp,
    }));
    setBootState('idle'); // Reset boot test
  };

  // Remove selected component
  const handleRemoveComponent = (category: string) => {
    sfx.playClick();
    setSelected((prev) => ({
      ...prev,
      [category]: null,
    }));
    setBootState('idle');
  };

  // Calculate totals
  const selectedList = Object.values(selected) as (FreeBuildComponent | null)[];

  const totalCost: number = selectedList.reduce((acc: number, comp) => {
    const p = comp ? comp.price : 0;
    return acc + p;
  }, 0);
  
  const totalWattage: number = selectedList.reduce((acc: number, comp) => {
    const w = comp ? comp.wattage : 0;
    return acc + w;
  }, 0);
  
  // Get Selected PSU capacity
  const psuWattage = selected.psu 
    ? parseInt((selected.psu as FreeBuildComponent).specs['Công suất'] as string) || 500
    : 0;

  // Calculate overall performance score
  const selectedCount = selectedList.filter(Boolean).length;
  const avgPerformance: number = selectedCount > 0
    ? (selectedList.reduce((acc: number, comp) => {
        const s = comp ? comp.score : 0;
        return acc + s;
      }, 0) / 8)
    : 0;

  // Run full system diagnostic & Boot Emulator
  const handleBootSystem = () => {
    sfx.playClick();
    setBootState('testing');
    setBootLogs(['Initializing BIOS...']);
    const logs: string[] = [];
    const errors: string[] = [];

    // Simulate boot logs
    setTimeout(() => {
      // 1. Critical parts check
      const criticalCategories = ['cpu', 'motherboard', 'ram', 'storage', 'psu', 'case'];
      const missing = criticalCategories.filter((cat) => !selected[cat]);
      
      if (missing.length > 0) {
        errors.push(`Lỗi phần cứng nghiêm trọng: Thiếu linh kiện thiết yếu (${missing.map(m => m.toUpperCase()).join(', ')}).`);
      }

      // 2. Socket Compatibility check (Intel CPU vs AMD socket, etc.)
      if (selected.cpu && selected.motherboard) {
        const cpuSocket = selected.cpu.specs['Socket'] as string;
        const mbSocket = selected.motherboard.specs['Socket'] as string;
        
        if (cpuSocket !== mbSocket) {
          errors.push(`Lỗi tương thích: CPU sử dụng socket ${cpuSocket} nhưng bo mạch chủ sử dụng socket ${mbSocket}. Không thể gắn CPU vật lý!`);
        }
      }

      // 3. Power consumption limits
      if (selected.psu && totalWattage > psuWattage) {
        errors.push(`Lỗi dòng điện: Tổng công suất linh kiện tải (${totalWattage}W) vượt quá công suất định mức của Bộ nguồn PSU (${psuWattage}W). Hệ thống sập nguồn ngay khi khởi động!`);
      }

      // Populate logs
      logs.push('BIOS v2.19: Scanning hardware topology...');
      if (selected.cpu) logs.push(`Detecting processor: ${selected.cpu.name}... OK.`);
      if (selected.motherboard) logs.push(`Binding chipset: ${selected.motherboard.name}... OK.`);
      if (selected.ram) logs.push(`Testing system RAM: ${selected.ram.specs['Dung lượng']} at full bus speed... OK.`);
      if (selected.gpu) {
        logs.push(`Loading graphics adapter: ${selected.gpu.name}... OK.`);
      } else {
        logs.push('Warning: No discrete GPU detected. Using CPU integrated graphics if available.');
      }
      if (selected.storage) logs.push(`Mounting storage block: ${selected.storage.name}... OK.`);
      if (selected.cooler) logs.push(`Fan speed monitor: ${selected.cooler.name} reporting active RPM... OK.`);

      setBootLogs(logs);

      setTimeout(() => {
        if (errors.length > 0) {
          sfx.playError();
          setDiagnostics(errors);
          setBootState('failed');
        } else {
          sfx.playBoot();
          setDiagnostics([]);
          setBootState('success');
        }
      }, 1500);
    }, 1000);
  };

  const handleResetBuild = () => {
    sfx.playClick();
    setSelected({
      cpu: null,
      motherboard: null,
      ram: null,
      gpu: null,
      storage: null,
      cooler: null,
      psu: null,
      case: null,
    });
    setBootState('idle');
    setDiagnostics([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="free-build-lab">
      
      {/* LEFT COLUMN: System Configurator (8/12 cols) */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Active Configuration slots */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Cpu className="h-4 w-4 text-indigo-400" />
                Cấu Hình Máy Tính Tự Do
              </h3>
              <p className="text-xs text-zinc-400">Chọn linh kiện chất lượng cao để hoàn thiện dàn máy lý tưởng</p>
            </div>
            <button
              onClick={handleResetBuild}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-400 transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Xóa Cấu Hình</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3" id="config-slots">
            {['cpu', 'motherboard', 'ram', 'gpu', 'storage', 'cooler', 'psu', 'case'].map((category) => {
              const comp = selected[category];
              const displayNames: { [key: string]: string } = {
                cpu: 'Vi Xử Lý (CPU)',
                motherboard: 'Bo Mạch (Main)',
                ram: 'Bộ Nhớ (RAM)',
                gpu: 'Card Đồ Họa (GPU)',
                storage: 'Ổ Cứng (SSD/HDD)',
                cooler: 'Tản Nhiệt (Cooler)',
                psu: 'Bộ Nguồn (PSU)',
                case: 'Vỏ Thùng Máy (Case)'
              };

              return (
                <div
                  key={category}
                  className={`rounded-xl border p-3 flex flex-col justify-between min-h-[110px] relative transition-all ${
                    comp
                      ? 'bg-zinc-900/40 border-indigo-500/40 text-white'
                      : 'bg-zinc-950 border-zinc-900 text-zinc-600 border-dashed hover:border-zinc-800'
                  }`}
                >
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-zinc-500 block mb-1">
                      {displayNames[category]}
                    </span>
                    {comp ? (
                      <div>
                        <h4 className="text-xs font-bold leading-tight text-zinc-200 line-clamp-2">
                          {comp.name}
                        </h4>
                        <p className="text-[10px] text-indigo-400 font-mono mt-1">
                          {comp.price.toLocaleString('vi-VN')} đ
                        </p>
                      </div>
                    ) : (
                      <p className="text-[11px] text-zinc-600 italic">Trống - Chưa chọn</p>
                    )}
                  </div>

                  {comp && (
                    <button
                      onClick={() => handleRemoveComponent(category)}
                      className="absolute top-2 right-2 text-zinc-500 hover:text-rose-400 p-0.5 rounded-md hover:bg-zinc-900 transition-all"
                      title="Gỡ bỏ"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Components Selector list (Tabbed or scrollable filter) */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-xl">
          <h3 className="text-sm font-bold text-white mb-4">Kho Linh Kiện Lắp Ráp</h3>
          
          <div className="space-y-6 max-h-[380px] overflow-y-auto pr-1">
            {['cpu', 'motherboard', 'ram', 'gpu', 'storage', 'cooler', 'psu', 'case'].map((category) => {
              const catComps = components.filter((c) => c.category === category);
              const activeInCat = selected[category];
              const categoryTitle: { [key: string]: string } = {
                cpu: 'Bộ vi xử lý (CPU)',
                motherboard: 'Bo mạch chủ (Motherboard)',
                ram: 'Bộ nhớ RAM',
                gpu: 'Card đồ họa màn hình (GPU)',
                storage: 'Thiết bị lưu trữ (SSD/HDD)',
                cooler: 'Hệ thống làm mát (Cooler)',
                psu: 'Bộ cấp nguồn (PSU)',
                case: 'Vỏ thùng máy (Case)'
              };

              return (
                <div key={category} className="border-b border-zinc-900 pb-5 last:border-0 last:pb-0">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    {categoryTitle[category]}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {catComps.map((comp) => {
                      const isSelected = activeInCat?.id === comp.id;

                      return (
                        <div
                          key={comp.id}
                          onClick={() => handleSelectComponent(category, comp)}
                          className={`rounded-xl border p-3 flex flex-col justify-between cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-indigo-600/10 border-indigo-500 shadow-lg shadow-indigo-600/5 ring-1 ring-indigo-500/20'
                              : 'bg-zinc-900/30 border-zinc-850 hover:border-zinc-700 hover:bg-zinc-900/60'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <span className="text-[10px] font-bold text-zinc-400">{comp.brand}</span>
                              <span className="text-[10px] font-mono font-semibold text-emerald-400">
                                {comp.price > 0 ? `${comp.price.toLocaleString('vi-VN')} đ` : 'Kèm CPU'}
                              </span>
                            </div>
                            <h5 className="text-xs font-bold text-white line-clamp-2 leading-tight">
                              {comp.name}
                            </h5>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-zinc-900/60 flex flex-col gap-1 text-[10px] text-zinc-400">
                            {Object.entries(comp.specs).map(([k, v]) => (
                              <div key={k} className="flex justify-between">
                                <span className="text-zinc-500">{k}:</span>
                                <span className="text-zinc-300 font-semibold truncate max-w-[120px]">{v}</span>
                              </div>
                            ))}
                            <div className="flex justify-between border-t border-zinc-900/40 pt-1 mt-1">
                              <span className="text-zinc-500">Tải điện:</span>
                              <span className="text-amber-500 font-semibold font-mono">{comp.wattage}W</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Diagnostics & Power monitor (4/12 cols) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Live Power & Performance Dashboard */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-xl space-y-5">
          <h3 className="text-sm font-bold text-white border-b border-zinc-900 pb-2 flex items-center gap-1.5">
            <Gauge className="h-4 w-4 text-indigo-400" />
            Bảng Kiểm Soát Trạng Thái
          </h3>

          {/* Price Monitor */}
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-zinc-500">Tổng chi phí dự kiến</span>
            <div className="flex items-baseline gap-1 text-2xl font-extrabold text-indigo-400">
              {totalCost.toLocaleString('vi-VN')}
              <span className="text-xs font-semibold text-zinc-400">VND</span>
            </div>
          </div>

          {/* Wattage Monitor */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-zinc-400">Công suất tiêu thụ</span>
              <span className={`font-mono ${selected.psu && totalWattage > psuWattage ? 'text-rose-400 font-bold animate-pulse' : 'text-amber-400'}`}>
                {totalWattage}W / {psuWattage > 0 ? `${psuWattage}W (Nguồn)` : 'Chưa lắp nguồn'}
              </span>
            </div>
            <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  selected.psu && totalWattage > psuWattage ? 'bg-rose-500' : 'bg-amber-500'
                }`}
                style={{ width: `${selected.psu ? Math.min((totalWattage / psuWattage) * 100, 100) : 0}%` }}
              />
            </div>
            {selected.psu && totalWattage > psuWattage && (
              <p className="text-[10px] text-rose-400 flex items-center gap-1">
                <AlertTriangle className="h-3 w-3 flex-shrink-0" />
                <span>Cảnh báo: Bộ nguồn quá tải! Cần nâng cấp nguồn lớn hơn.</span>
              </p>
            )}
          </div>

          {/* Performance Estimates */}
          <div className="space-y-3 pt-3 border-t border-zinc-900">
            <span className="text-[10px] uppercase font-bold text-zinc-500">Điểm số hiệu năng ước lượng</span>
            
            {/* Gaming Score */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-zinc-400">Trải nghiệm Gaming (FPS, Render)</span>
                <span className="font-mono text-zinc-200 font-bold">{Math.round(avgPerformance * 100)}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 transition-all duration-500"
                  style={{ width: `${avgPerformance * 100}%` }}
                />
              </div>
            </div>

            {/* Workstation Score */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-zinc-400">Đa nhiệm & Học máy (AI, Code)</span>
                <span className="font-mono text-zinc-200 font-bold">
                  {Math.round((selected.cpu ? selected.cpu.score : 0) * 0.6 + (selected.ram ? selected.ram.score : 0) * 0.4)}%
                </span>
              </div>
              <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${(selected.cpu ? selected.cpu.score : 0) * 0.6 + (selected.ram ? selected.ram.score : 0) * 0.4}%` }}
                />
              </div>
            </div>
          </div>

          {/* Boot up Button */}
          <button
            onClick={handleBootSystem}
            disabled={bootState === 'testing'}
            className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold shadow-lg shadow-indigo-600/10 active:scale-95 transition-all ${
              bootState === 'testing'
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            <Play className="h-4 w-4" />
            <span>KÍCH HOẠT KHỞI ĐỘNG (BOOT)</span>
          </button>
        </div>

        {/* Boot & Diagnostics Console emulator */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Terminal className="h-4 w-4 text-emerald-400" />
            Màn Hình Kiểm Tra Hệ Thống
          </h3>

          <div className="bg-zinc-900 border border-zinc-850 rounded-xl p-4 min-h-[160px] max-h-[220px] overflow-y-auto font-mono text-xs space-y-2 select-all">
            {bootState === 'idle' && (
              <p className="text-zinc-500 italic">Hệ thống tắt nguồn. Đang chờ lệnh khởi động...</p>
            )}

            {bootState === 'testing' && (
              <div className="space-y-1.5">
                <p className="text-indigo-400 animate-pulse">Đang rà soát phần cứng hệ thống...</p>
                {bootLogs.map((log, i) => (
                  <p key={i} className="text-zinc-400">{log}</p>
                ))}
              </div>
            )}

            {bootState === 'success' && (
              <div className="space-y-2">
                <p className="text-emerald-400 font-bold">● BIOS POST SUCCESSFUL.</p>
                <p className="text-zinc-300">Boot Loader: Loading OS Kernel...</p>
                <div className="rounded border border-emerald-500/20 bg-emerald-500/5 p-2.5 text-[11px] leading-relaxed text-emerald-400">
                  <p className="font-bold">MÁY TÍNH BOOT THÀNH CÔNG! 🎉</p>
                  <p className="text-zinc-400 mt-1">
                    Cấu hình ổn định, không có lỗi xung đột phần cứng. Máy của bạn đạt hiệu năng rất tuyệt vời!
                  </p>
                </div>
              </div>
            )}

            {bootState === 'failed' && (
              <div className="space-y-2">
                <p className="text-rose-400 font-bold flex items-center gap-1">
                  <span>● BIOS DIAGNOSIS DETECTED ERRORS.</span>
                </p>
                <div className="space-y-1 text-rose-300 text-[11px]">
                  {diagnostics.map((err, i) => (
                    <p key={i} className="flex items-start gap-1">
                      <span className="text-rose-500">❌</span>
                      <span>{err}</span>
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
