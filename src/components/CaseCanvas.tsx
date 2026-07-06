/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AssemblyStep, PCPart } from '../types';
import { sfx } from '../lib/sound';
import { RotateCw, RotateCcw, Check, AlertCircle, Sparkles, Wrench } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CaseCanvasProps {
  currentStep: AssemblyStep | null;
  installedParts: string[];
  rotation: number;
  setRotation: (rotation: number) => void;
  onInstallSuccess: () => void;
  isBooted: boolean;
  partsInfo: PCPart[];
}

export default function CaseCanvas({
  currentStep,
  installedParts,
  rotation,
  setRotation,
  onInstallSuccess,
  isBooted,
  partsInfo,
}: CaseCanvasProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const [screwProgress, setScrewProgress] = useState<string[]>([]); // Track screws that are tightened

  // Find active part details
  const activePart = currentStep ? partsInfo.find((p) => p.id === currentStep.partId) : null;

  // Handle Rotation
  const rotateLeft = () => {
    sfx.playClick();
    setRotation((rotation - 90 + 360) % 360);
    setError(null);
  };

  const rotateRight = () => {
    sfx.playClick();
    setRotation((rotation + 90) % 360);
    setError(null);
  };

  // Handle clicking "Lắp đặt / Gắn linh kiện"
  const handleInstall = () => {
    if (!currentStep) return;

    // 1. Check if rotation is required and matches
    if (currentStep.requiredRotation !== undefined) {
      if (rotation !== currentStep.requiredRotation) {
        sfx.playError();
        setError(`Sai hướng lắp ráp! Hãy chú ý đến khía bảo vệ hoặc góc tam giác định vị để xoay linh kiện đúng chiều.`);
        return;
      }
    }

    // 2. Special steps that require clicking screws
    const screwSteps = ['psu_screws', 'motherboard_screws', 'gpu_screws', 'wifi_card_screws', 'hdd_screws'];
    if (screwSteps.includes(currentStep.id)) {
      setError('Hãy nhấp vào các vị trí ốc vít màu cam trên màn hình để vặn chặt chúng.');
      return;
    }

    // Success installation!
    sfx.playSuccess();
    setSuccess(true);
    setError(null);
    setTimeout(() => {
      setSuccess(false);
      onInstallSuccess();
    }, 1200);
  };

  // Handle clicking screw targets
  const handleScrewClick = (screwId: string, requiredCount: number) => {
    if (!currentStep) return;
    sfx.playClick();
    if (!screwProgress.includes(screwId)) {
      const updated = [...screwProgress, screwId];
      setScrewProgress(updated);
      if (updated.length >= requiredCount) {
        // All screws tightened!
        sfx.playSuccess();
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setScrewProgress([]);
          onInstallSuccess();
        }, 1200);
      }
    }
  };

  // Check if a part is installed
  const isInstalled = (partId: string) => installedParts.includes(partId);

  // Determine which visual panel to display
  const getActiveView = () => {
    if (!currentStep) return 'motherboard';
    if (currentStep.module === 'motherboard') return 'motherboard';
    if (currentStep.module === 'external_cables') return 'external';
    return 'internal';
  };

  const view = getActiveView();

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl relative overflow-hidden h-full min-h-[550px]" id="case-canvas-container">
      {/* Canvas Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2 text-zinc-400 text-xs uppercase tracking-wider font-semibold">
          <Wrench className="h-4 w-4 text-indigo-400" />
          <span>
            {view === 'motherboard' && 'Bàn kỹ thuật: Bo mạch chủ'}
            {view === 'internal' && 'Bên trong Thùng máy (Internal Chassis)'}
            {view === 'external' && 'Kết nối ngoại vi phía sau (Rear Panels)'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`inline-block h-2 w-2 rounded-full ${isBooted ? 'bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50' : 'bg-rose-500'}`} />
          <span className="text-[10px] font-mono uppercase text-zinc-500">
            {isBooted ? 'System Live' : 'System Offline'}
          </span>
        </div>
      </div>

      {/* Main Graphics Stage */}
      <div className="flex-1 flex items-center justify-center relative bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-xl border border-zinc-900 overflow-hidden min-h-[360px] p-4">
        
        {/* Render View: MOTHERBOARD BENCH */}
        {view === 'motherboard' && (
          <svg viewBox="0 0 400 400" className="w-full max-w-[360px] h-auto drop-shadow-2xl" id="svg-motherboard">
            {/* PCB Board */}
            <rect x="20" y="20" width="360" height="360" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="4" />
            <path d="M 40 40 L 360 40 M 40 80 L 360 80 M 40 120 L 360 120" stroke="#1e1b4b" strokeWidth="1" strokeDasharray="5,5" />
            
            {/* Integrated I/O Shield Ports */}
            <rect x="10" y="30" width="10" height="110" fill="#64748b" rx="2" />
            
            {/* PCI-Express Slots */}
            <rect x="50" y="260" width="280" height="18" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="2" />
            <text x="60" y="272" fill="#94a3b8" fontSize="8" fontFamily="monospace">PCIEX16_GPU</text>

            <rect x="50" y="310" width="180" height="10" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1" />
            <text x="60" y="318" fill="#64748b" fontSize="6" fontFamily="monospace">PCIEX1_WIFI</text>

            {/* RAM Slots */}
            {/* Slot 1 */}
            <rect x="280" y="60" width="14" height="170" rx="3" fill={currentStep?.id === 'ram_1_install' ? '#3730a3' : '#0f172a'} stroke={currentStep?.id === 'ram_1_install' ? '#818cf8' : '#334155'} strokeWidth="1.5" className={currentStep?.id === 'ram_1_install' ? 'animate-pulse' : ''} />
            <rect x="284" y="140" width="6" height="10" fill="#334155" /> {/* Notch guide */}
            {/* Slot 2 */}
            <rect x="310" y="60" width="14" height="170" rx="3" fill={currentStep?.id === 'ram_2_install' ? '#3730a3' : '#0f172a'} stroke={currentStep?.id === 'ram_2_install' ? '#818cf8' : '#334155'} strokeWidth="1.5" className={currentStep?.id === 'ram_2_install' ? 'animate-pulse' : ''} />
            <rect x="314" y="140" width="6" height="10" fill="#334155" />

            {/* RAM 1 Graphic (if installed) */}
            {isInstalled('ram_1') && (
              <g id="installed-ram-1">
                <rect x="282" y="62" width="10" height="166" rx="2" fill="#111827" stroke="#475569" />
                <rect x="283" y="100" width="8" height="20" fill="#facc15" />
                <rect x="283" y="150" width="8" height="20" fill="#facc15" />
                {/* Gold Pins */}
                <line x1="282" y1="62" x2="282" y2="228" stroke="#fbbf24" strokeWidth="2" strokeDasharray="1,2" />
                {/* Lock Ears closed */}
                <path d="M 280 58 L 287 62 L 280 66 Z" fill="#94a3b8" />
                <path d="M 280 232 L 287 228 L 280 224 Z" fill="#94a3b8" />
              </g>
            )}

            {/* RAM 2 Graphic (if installed) */}
            {isInstalled('ram_2') && (
              <g id="installed-ram-2">
                <rect x="312" y="62" width="10" height="166" rx="2" fill="#111827" stroke="#475569" />
                <rect x="313" y="100" width="8" height="20" fill="#facc15" />
                <rect x="313" y="150" width="8" height="20" fill="#facc15" />
                <line x1="312" y1="62" x2="312" y2="228" stroke="#fbbf24" strokeWidth="2" strokeDasharray="1,2" />
                <path d="M 310 58 L 317 62 L 310 66 Z" fill="#94a3b8" />
                <path d="M 310 232 L 317 228 L 310 224 Z" fill="#94a3b8" />
              </g>
            )}

            {/* CPU Socket Housing */}
            <rect x="100" y="70" width="110" height="110" rx="8" fill="#334155" stroke="#475569" strokeWidth="3" id="cpu-socket-area" />
            <rect x="110" y="80" width="90" height="90" rx="4" fill="#0f172a" stroke="#1e293b" />
            
            {/* LGA Pins Pattern */}
            <rect x="115" y="85" width="80" height="80" fill="#111827" stroke="#1e293b" strokeDasharray="2,2" />
            
            {/* CPU Socket Triangle Indicator in socket */}
            <polygon points="112,170 120,170 112,162" fill="#fbbf24" />

            {/* CPU Installed Graphic */}
            {(isInstalled('cpu') || isInstalled('cpu_lock')) && (
              <g id="installed-cpu">
                {/* CPU base substrate */}
                <rect x="110" y="80" width="90" height="90" rx="4" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
                {/* CPU Integrated Heat Spreader (IHS) */}
                <rect x="120" y="90" width="70" height="70" rx="6" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
                <text x="132" y="125" fill="#475569" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Intel i5</text>
                <text x="135" y="140" fill="#64748b" fontSize="6" fontFamily="monospace">LGA1700 2.5G</text>
                {/* Golden Triangle alignment */}
                <polygon points="112,170 120,170 112,162" fill="#f59e0b" />
              </g>
            )}

            {/* CPU Socket Cover (Socket Metal Lid) */}
            {currentStep?.id === 'cpu_lock' && !isInstalled('cpu_lock') && (
              <g id="socket-cover-unlocked" className="cursor-pointer" onClick={handleInstall}>
                {/* Silver Metal frame swung open slightly or indicated */}
                <rect x="105" y="65" width="100" height="100" rx="4" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" />
                {/* Lock lever raised */}
                <line x1="210" y1="160" x2="230" y2="100" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                <circle cx="230" cy="100" r="4" fill="#ef4444" />
                <text x="215" y="85" fill="#f59e0b" fontSize="8" fontWeight="bold">CLICK KHÓA</text>
              </g>
            )}

            {/* CPU Locked cover (Metal lid shut) */}
            {isInstalled('cpu_lock') && (
              <g id="socket-cover-locked">
                <rect x="106" y="76" width="98" height="98" rx="4" fill="none" stroke="#475569" strokeWidth="3" />
                <rect x="122" y="92" width="66" height="66" fill="none" stroke="#64748b" strokeWidth="2" />
                {/* Lock lever clamped down */}
                <line x1="210" y1="160" x2="210" y2="75" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
                <line x1="210" y1="75" x2="195" y2="75" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
              </g>
            )}

            {/* Thermal Paste layer (Syringe step) */}
            {isInstalled('thermal_paste') && (
              <g id="paste-dots">
                {/* Gray paste pattern on CPU */}
                <circle cx="155" cy="125" r="5" fill="#94a3b8" />
                <circle cx="150" cy="120" r="3" fill="#cbd5e1" />
                <circle cx="160" cy="122" r="3" fill="#cbd5e1" />
                <circle cx="154" cy="131" r="3.5" fill="#cbd5e1" />
                <circle cx="147" cy="127" r="2.5" fill="#cbd5e1" />
              </g>
            )}

            {/* Highlight thermal paste target */}
            {currentStep?.id === 'thermal_paste' && !isInstalled('thermal_paste') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <circle cx="155" cy="125" r="14" fill="#a5f3fc" fillOpacity="0.3" stroke="#06b6d4" strokeWidth="2" />
                <text x="135" y="105" fill="#06b6d4" fontSize="8" fontWeight="bold">BƠM KEO TẠI ĐÂY</text>
              </g>
            )}

            {/* CPU Cooler / Fan installed */}
            {isInstalled('cpu_fan') && (
              <g id="installed-cpu-cooler">
                {/* Aluminum Heatsink Base Block */}
                <rect x="90" y="60" width="130" height="130" rx="12" fill="#64748b" fillOpacity="0.9" stroke="#475569" strokeWidth="2" />
                {/* Cooling Fins lines */}
                <line x1="100" y1="70" x2="210" y2="70" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="80" x2="210" y2="80" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="90" x2="210" y2="90" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="100" x2="210" y2="100" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="110" x2="210" y2="110" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="120" x2="210" y2="120" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="130" x2="210" y2="130" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="140" x2="210" y2="140" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="150" x2="210" y2="150" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="160" x2="210" y2="160" stroke="#475569" strokeWidth="1.5" />
                <line x1="100" y1="170" x2="210" y2="170" stroke="#475569" strokeWidth="1.5" />
                
                {/* 4 Bracket corner locking pegs */}
                <circle cx="85" cy="55" r="6" fill="#1e293b" stroke="#94a3b8" />
                <circle cx="225" cy="55" r="6" fill="#1e293b" stroke="#94a3b8" />
                <circle cx="85" cy="195" r="6" fill="#1e293b" stroke="#94a3b8" />
                <circle cx="225" cy="195" r="6" fill="#1e293b" stroke="#94a3b8" />
                
                {/* Fan center motor hub */}
                <circle cx="155" cy="125" r="45" fill="#0f172a" stroke="#818cf8" strokeWidth="2" />
                <circle cx="155" cy="125" r="15" fill="#312e81" />
                
                {/* Fan blades (rotating CSS class if system is booted) */}
                <g className={isBooted ? 'origin-[155px_125px] animate-[spin_1s_linear_infinite]' : ''}>
                  <path d="M 155 110 Q 130 90 120 110 Q 140 125 155 125 Z" fill="#4f46e5" fillOpacity="0.7" />
                  <path d="M 170 125 Q 190 100 170 90 Q 155 110 155 125 Z" fill="#4f46e5" fillOpacity="0.7" />
                  <path d="M 155 140 Q 180 160 190 140 Q 170 125 155 125 Z" fill="#4f46e5" fillOpacity="0.7" />
                  <path d="M 140 125 Q 120 150 140 160 Q 155 140 155 125 Z" fill="#4f46e5" fillOpacity="0.7" />
                </g>
                <text x="135" y="128" fill="#ffffff" fontSize="8" fontWeight="bold">COOLER</text>
              </g>
            )}

            {/* Fan Power Connector wire cắm vào Mainboard */}
            {isInstalled('cpu_fan_wire') && (
              <path d="M 220 60 Q 250 40 260 50 T 265 60" fill="none" stroke="#22c55e" strokeWidth="3" />
            )}
            
            {/* Highlight fan connector target */}
            {currentStep?.id === 'cpu_fan_wire' && !isInstalled('cpu_fan_wire') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="250" y="45" width="20" height="15" fill="#facc15" fillOpacity="0.4" stroke="#eab308" strokeWidth="2" />
                <text x="220" y="38" fill="#eab308" fontSize="7" fontWeight="bold">CỔNG CPU_FAN</text>
              </g>
            )}
          </svg>
        )}

        {/* Render View: INTERNAL CASE ASSEMBLY */}
        {view === 'internal' && (
          <svg viewBox="0 0 500 400" className="w-full max-w-[420px] h-auto drop-shadow-2xl" id="svg-internal-case">
            {/* PC Case background chassis outline */}
            <rect x="20" y="20" width="460" height="360" rx="12" fill="#09090b" stroke="#27272a" strokeWidth="5" />
            
            {/* Rear Honeycomb Grill & Fan region */}
            <rect x="25" y="100" width="5" height="160" fill="#3f3f46" />
            <circle cx="55" cy="150" r="30" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
            <line x1="55" y1="120" x2="55" y2="180" stroke="#3f3f46" />
            <line x1="25" y1="150" x2="85" y2="150" stroke="#3f3f46" />

            {/* Power Supply Unit (PSU) installation zone (Bottom-Left) */}
            <g id="psu-installation-zone">
              {isInstalled('psu') ? (
                <g id="installed-psu">
                  <rect x="30" y="270" width="160" height="100" rx="6" fill="#18181b" stroke="#3f3f46" strokeWidth="3" />
                  <circle cx="110" cy="320" r="35" fill="#09090b" stroke="#27272a" strokeWidth="2" />
                  {/* PSU label */}
                  <rect x="40" y="280" width="50" height="20" fill="#ef4444" rx="2" />
                  <text x="45" y="293" fill="#ffffff" fontSize="8" fontWeight="bold">650W</text>
                  <line x1="80" y1="320" x2="140" y2="320" stroke="#27272a" />
                  {/* Power Cables coming out of PSU */}
                  <path d="M 190 320 C 230 320, 240 280, 260 260" fill="none" stroke="#27272a" strokeWidth="6" />
                  <path d="M 190 330 C 250 330, 270 290, 310 280" fill="none" stroke="#eab308" strokeWidth="3" />
                </g>
              ) : (
                currentStep?.id === 'psu_install' && (
                  <rect x="30" y="270" width="160" height="100" rx="6" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6,4" className="animate-pulse" />
                )
              )}
            </g>

            {/* PSU Screws flashing anchors */}
            {currentStep?.id === 'psu_screws' && (
              <g id="psu-screws-anchors">
                {/* 4 Screws along the edge of PSU (outside view context, but we place inside for interactivity) */}
                {['psu_sc1', 'psu_sc2', 'psu_sc3', 'psu_sc4'].map((sc, idx) => {
                  const coords = [
                    { x: 38, y: 278 },
                    { x: 182, y: 278 },
                    { x: 38, y: 362 },
                    { x: 182, y: 362 }
                  ][idx];
                  const active = screwProgress.includes(sc);
                  return (
                    <g key={sc} className="cursor-pointer" onClick={() => handleScrewClick(sc, 4)}>
                      <circle cx={coords.x} cy={coords.y} r={7} fill={active ? '#22c55e' : '#f97316'} className={active ? '' : 'animate-ping'} />
                      <circle cx={coords.x} cy={coords.y} r={5} fill={active ? '#15803d' : '#ea580c'} stroke="#ffffff" strokeWidth="1" />
                      <line x1={coords.x-3} y1={coords.y} x2={coords.x+3} y2={coords.y} stroke="#fff" />
                    </g>
                  );
                })}
                <text x="70" y="325" fill="#f97316" fontSize="10" fontWeight="bold">BẮT 4 VÍT NGUỒN</text>
              </g>
            )}

            {/* Motherboard Mount Area (Center-Top-Right) */}
            <g id="motherboard-chassis-mount">
              {isInstalled('motherboard_case') ? (
                <g id="installed-motherboard-in-case" transform="translate(140, 50) scale(0.75)">
                  {/* Scaled down MB drawing */}
                  <rect x="20" y="20" width="360" height="360" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="4" />
                  
                  {/* Slots and elements scaled */}
                  <rect x="100" y="70" width="110" height="110" rx="8" fill="#334155" />
                  {/* CPU Fan (if installed) */}
                  <circle cx="155" cy="125" r="45" fill="#0f172a" stroke="#818cf8" strokeWidth="2" />
                  <circle cx="155" cy="125" r="15" fill="#312e81" />
                  
                  {/* RAMs */}
                  <rect x="280" y="60" width="12" height="170" fill="#111827" />
                  <rect x="310" y="60" width="12" height="170" fill="#111827" />
                  {/* GPU PCIe slot placement reference */}
                  <rect x="50" y="260" width="280" height="18" fill="#0f172a" />
                  <rect x="50" y="310" width="180" height="10" fill="#0f172a" />

                  {/* Installed GPU in case */}
                  {isInstalled('gpu') && (
                    <g id="gpu-graphics-on-mb" transform="translate(0, 0)">
                      {/* Heavy Graphic Video Card overlay */}
                      <rect x="30" y="220" width="310" height="75" rx="6" fill="#09090b" stroke="#ef4444" strokeWidth="2" />
                      <circle cx="110" cy="258" r="22" fill="#1e1b4b" stroke="#4f46e5" strokeWidth="2" />
                      <circle cx="230" cy="258" r="22" fill="#1e1b4b" stroke="#4f46e5" strokeWidth="2" />
                      <rect x="40" y="230" width="100" height="12" fill="#ef4444" rx="2" />
                      <text x="45" y="239" fill="#fff" fontSize="8" fontWeight="bold">GEFORCE RTX</text>
                    </g>
                  )}

                  {/* Installed Wifi Card in case */}
                  {isInstalled('wifi_card') && (
                    <g id="wifi-on-mb">
                      <rect x="40" y="305" width="120" height="25" rx="2" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
                      <rect x="130" y="300" width="25" height="12" fill="#0284c7" />
                      <text x="45" y="318" fill="#3b82f6" fontSize="7">WIFI 6 DUAL-BAND</text>
                    </g>
                  )}
                </g>
              ) : (
                currentStep?.id === 'motherboard_case_install' && (
                  <rect x="155" y="65" width="270" height="270" rx="10" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6,4" className="animate-pulse" />
                )
              )}
            </g>

            {/* Motherboard Screws flashing anchors */}
            {currentStep?.id === 'motherboard_screws' && (
              <g id="mb-screws-anchors">
                {['mb_s1', 'mb_s2', 'mb_s3', 'mb_s4', 'mb_s5', 'mb_s6'].map((sc, idx) => {
                  const coords = [
                    { x: 170, y: 80 },
                    { x: 400, y: 80 },
                    { x: 170, y: 200 },
                    { x: 400, y: 200 },
                    { x: 170, y: 300 },
                    { x: 400, y: 300 }
                  ][idx];
                  const active = screwProgress.includes(sc);
                  return (
                    <g key={sc} className="cursor-pointer" onClick={() => handleScrewClick(sc, 6)}>
                      <circle cx={coords.x} cy={coords.y} r={7} fill={active ? '#22c55e' : '#f97316'} className={active ? '' : 'animate-ping'} />
                      <circle cx={coords.x} cy={coords.y} r={5} fill={active ? '#15803d' : '#ea580c'} stroke="#ffffff" strokeWidth="1" />
                    </g>
                  );
                })}
                <text x="210" y="190" fill="#f97316" fontSize="10" fontWeight="bold">BẮT VÍT BO MẠCH CHỦ (6 VỊ TRÍ)</text>
              </g>
            )}

            {/* Adapter cards (GPU, Wifi) Highlight boxes */}
            {currentStep?.id === 'gpu_install' && !isInstalled('gpu') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="150" y="210" width="250" height="60" fill="#ef4444" fillOpacity="0.2" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,3" />
                <text x="180" y="245" fill="#ef4444" fontSize="10" fontWeight="bold">CẮM CARD MÀN HÌNH PCIe x16</text>
              </g>
            )}

            {currentStep?.id === 'gpu_screws' && (
              <g className="cursor-pointer" onClick={() => handleScrewClick('gpu_sc', 1)}>
                <circle cx="152" cy="220" r="8" fill={screwProgress.includes('gpu_sc') ? '#22c55e' : '#f97316'} className={screwProgress.includes('gpu_sc') ? '' : 'animate-ping'} />
                <circle cx="152" cy="220" r="5" fill={screwProgress.includes('gpu_sc') ? '#15803d' : '#ea580c'} stroke="#fff" />
                <text x="165" y="223" fill="#f97316" fontSize="8" fontWeight="bold">BẮT VÍT KHE CHẮN GPU</text>
              </g>
            )}

            {currentStep?.id === 'wifi_card_install' && !isInstalled('wifi_card') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="165" y="275" width="120" height="25" fill="#3b82f6" fillOpacity="0.2" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4,2" />
                <text x="180" y="290" fill="#3b82f6" fontSize="7" fontWeight="bold">CẮM CARD WIFI PCIe x1</text>
              </g>
            )}

            {currentStep?.id === 'wifi_card_screws' && (
              <g className="cursor-pointer" onClick={() => handleScrewClick('wifi_sc', 1)}>
                <circle cx="152" cy="285" r="8" fill={screwProgress.includes('wifi_sc') ? '#22c55e' : '#f97316'} className={screwProgress.includes('wifi_sc') ? '' : 'animate-ping'} />
                <circle cx="152" cy="285" r="5" fill={screwProgress.includes('wifi_sc') ? '#15803d' : '#ea580c'} stroke="#fff" />
                <text x="165" y="289" fill="#f97316" fontSize="8" fontWeight="bold">VẶN ỐC CARD WIFI</text>
              </g>
            )}

            {/* Hard Disk Drive (HDD) Zone (Far Right Front Bay) */}
            <g id="hdd-drive-bay">
              {isInstalled('hdd') ? (
                <g id="installed-hdd">
                  <rect x="360" y="240" width="105" height="45" rx="4" fill="#27272a" stroke="#3f3f46" strokeWidth="2" />
                  <path d="M 360 250 H 465" stroke="#18181b" />
                  <rect x="370" y="244" width="40" height="15" fill="#18181b" rx="1" />
                  <text x="374" y="254" fill="#64748b" fontSize="7" fontFamily="monospace">SEAGATE 1T</text>
                  {/* Metal details */}
                  <circle cx="445" cy="248" r="2" fill="#52525b" />
                  <circle cx="445" cy="272" r="2" fill="#52525b" />
                </g>
              ) : (
                currentStep?.id === 'hdd_install' && (
                  <rect x="360" y="240" width="105" height="45" rx="4" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5,3" className="animate-pulse" />
                )
              )}
            </g>

            {currentStep?.id === 'hdd_screws' && (
              <g id="hdd-screws-anchors">
                {['hdd_s1', 'hdd_s2'].map((sc, idx) => {
                  const coords = [
                    { x: 375, y: 262 },
                    { x: 440, y: 262 }
                  ][idx];
                  const active = screwProgress.includes(sc);
                  return (
                    <g key={sc} className="cursor-pointer" onClick={() => handleScrewClick(sc, 2)}>
                      <circle cx={coords.x} cy={coords.y} r={7} fill={active ? '#22c55e' : '#f97316'} className={active ? '' : 'animate-ping'} />
                      <circle cx={coords.x} cy={coords.y} r={5} fill={active ? '#15803d' : '#ea580c'} stroke="#ffffff" strokeWidth="1" />
                    </g>
                  );
                })}
                <text x="365" y="225" fill="#f97316" fontSize="8" fontWeight="bold">BẮT 2 VÍT Ổ CỨNG</text>
              </g>
            )}

            {/* Internal Cables Overlays */}
            {/* 24-Pin ATX Main Power Line */}
            {isInstalled('power_24pin') && (
              <path d="M 190 310 C 230 310, 280 220, 310 180" fill="none" stroke="#eab308" strokeWidth="4" strokeDasharray="4,2" />
            )}
            {currentStep?.id === 'power_24pin' && !isInstalled('power_24pin') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <line x1="190" y1="310" x2="310" y2="180" stroke="#eab308" strokeWidth="2" strokeDasharray="4,4" />
                <rect x="290" y="165" width="25" height="15" fill="#eab308" fillOpacity="0.4" stroke="#eab308" strokeWidth="1" />
                <text x="240" y="155" fill="#eab308" fontSize="8" fontWeight="bold">CẮM NGUỒN 24-PIN ATX</text>
              </g>
            )}

            {/* 8-Pin CPU Auxiliary Power Line */}
            {isInstalled('power_8pin_cpu') && (
              <path d="M 140 270 C 130 200, 110 120, 160 80" fill="none" stroke="#10b981" strokeWidth="3" />
            )}
            {currentStep?.id === 'power_8pin_cpu' && !isInstalled('power_8pin_cpu') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <path d="M 140 270 C 130 200, 110 120, 160 80" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" />
                <rect x="150" y="65" width="15" height="15" fill="#10b981" fillOpacity="0.4" stroke="#10b981" strokeWidth="1" />
                <text x="110" y="55" fill="#10b981" fontSize="8" fontWeight="bold">CẮM NGUỒN CPU 8-PIN</text>
              </g>
            )}

            {/* SATA Power to HDD */}
            {isInstalled('power_sata_hdd') && (
              <path d="M 190 330 C 250 350, 320 320, 365 270" fill="none" stroke="#ef4444" strokeWidth="3" />
            )}
            {currentStep?.id === 'power_sata_hdd' && !isInstalled('power_sata_hdd') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <line x1="190" y1="330" x2="365" y2="270" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3,3" />
                <text x="220" y="355" fill="#ef4444" fontSize="8" fontWeight="bold">CẮM NGUỒN SATA Ổ CỨNG</text>
              </g>
            )}

            {/* SATA Data Cable (Red cord motherboard connection) */}
            {isInstalled('sata_cable_motherboard') && (
              <path d="M 330 210 Q 320 230 350 220" fill="none" stroke="#3b82f6" strokeWidth="3" />
            )}
            {currentStep?.id === 'sata_cable_motherboard' && !isInstalled('sata_cable_motherboard') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="315" y="195" width="15" height="15" fill="#3b82f6" fillOpacity="0.4" stroke="#3b82f6" />
                <text x="250" y="215" fill="#3b82f6" fontSize="8" fontWeight="bold">CẮM SATA VÀO MAIN</text>
              </g>
            )}

            {/* SATA Data Cable linking to HDD */}
            {isInstalled('sata_cable_hdd') && (
              <path d="M 330 210 Q 340 215 365 250" fill="none" stroke="#22c55e" strokeWidth="3" />
            )}
            {currentStep?.id === 'sata_cable_hdd' && !isInstalled('sata_cable_hdd') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <line x1="330" y1="210" x2="365" y2="250" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="3,3" />
                <text x="270" y="235" fill="#22c55e" fontSize="8" fontWeight="bold">NỐI CÁP DỮ LIỆU ĐẾN Ổ CỨNG</text>
              </g>
            )}
          </svg>
        )}

        {/* Render View: EXTERNAL REAR CONNECTIONS */}
        {view === 'external' && (
          <svg viewBox="0 0 400 400" className="w-full max-w-[340px] h-auto drop-shadow-2xl" id="svg-external-rear">
            {/* Rear Panel Metal Frame */}
            <rect x="50" y="10" width="300" height="380" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="4" />
            <rect x="65" y="25" width="270" height="350" fill="#0f172a" rx="4" />

            {/* Motherboard I/O Shield Cutout */}
            <rect x="100" y="40" width="200" height="150" fill="#475569" rx="3" />
            <rect x="105" y="45" width="190" height="140" fill="#334155" />

            {/* PS/2 Ports */}
            <circle cx="130" cy="70" r="12" fill="#a855f7" />
            <circle cx="130" cy="70" r="8" fill="#1e293b" />
            <circle cx="160" cy="70" r="12" fill="#22c55e" />
            <circle cx="160" cy="70" r="8" fill="#1e293b" />
            
            {/* USB Ports on mainboard */}
            <rect x="190" y="60" width="20" height="25" fill="#1e293b" rx="1" />
            <rect x="220" y="60" width="20" height="25" fill="#1e293b" rx="1" />
            <rect x="190" y="95" width="20" height="25" fill="#1e293b" rx="1" />
            <rect x="220" y="95" width="20" height="25" fill="#1e293b" rx="1" />

            {/* RJ45 Lan Port */}
            <rect x="115" y="100" width="30" height="25" fill="#64748b" rx="1" stroke="#000" />
            <rect x="120" y="112" width="20" height="10" fill="#1e293b" />
            {/* Led indicators */}
            <circle cx="122" cy="104" r="2" fill="#22c55e" />
            <circle cx="138" cy="104" r="2" fill="#eab308" />

            {/* Audio Jack Panel */}
            <circle cx="125" cy="150" r="8" fill="#22c55e" /> {/* Line out */}
            <circle cx="150" cy="150" r="8" fill="#3b82f6" /> {/* Line In */}
            <circle cx="175" cy="150" r="8" fill="#ec4899" /> {/* Mic */}

            {/* Dedicated GPU Port Zone (Lower down) */}
            <rect x="100" y="210" width="200" height="40" fill="#334155" rx="3" />
            {/* HDMI Port */}
            <polygon points="170,225 195,225 190,237 175,237" fill="#1e293b" stroke="#94a3b8" />
            <text x="108" y="232" fill="#94a3b8" fontSize="7" fontFamily="monospace">GPU OUT</text>

            {/* Wireless Wi-Fi Card Gold Thread Screws */}
            <circle cx="130" cy="280" r="6" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
            <circle cx="160" cy="280" r="6" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
            <text x="180" y="284" fill="#64748b" fontSize="8" fontFamily="monospace">WIFI AX</text>

            {/* Power Supply AC Inlet (Bottom) */}
            <rect x="160" y="315" width="80" height="40" fill="#334155" rx="4" />
            <polygon points="175,325 225,325 215,345 185,345" fill="#0f172a" />
            <circle cx="185" cy="335" r="3" fill="#64748b" />
            <circle cx="200" cy="335" r="3" fill="#64748b" />
            <circle cx="215" cy="335" r="3" fill="#64748b" />

            {/* VISUAL OVERLAYS WHEN CONNECTED */}
            {/* Side panels attached */}
            {isInstalled('side_panels') && (
              <g id="installed-side-panels">
                {/* Visual cover plate left & right sides representing case closed */}
                <rect x="52" y="12" width="40" height="376" fill="#09090b" fillOpacity="0.9" />
                <rect x="308" y="12" width="40" height="376" fill="#09090b" fillOpacity="0.9" />
                {/* 4 Thumb screws */}
                <circle cx="56" cy="20" r="6" fill="#4b5563" stroke="#000" />
                <circle cx="344" cy="20" r="6" fill="#4b5563" stroke="#000" />
                <circle cx="56" cy="380" r="6" fill="#4b5563" stroke="#000" />
                <circle cx="344" cy="380" r="6" fill="#4b5563" stroke="#000" />
              </g>
            )}

            {/* Highlight side panel target */}
            {currentStep?.id === 'side_panels' && !isInstalled('side_panels') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="50" y="10" width="300" height="380" fill="none" stroke="#fbbf24" strokeWidth="4" strokeDasharray="8,4" />
                <text x="140" y="195" fill="#fbbf24" fontSize="12" fontWeight="bold">GẮN NẮP HÔNG VỎ CASE</text>
              </g>
            )}

            {/* External Monitor Cable plugged in */}
            {isInstalled('external_monitor') && (
              <g id="connected-monitor-cable">
                <path d="M 182 232 C 182 250, 160 280, 160 380" fill="none" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round" />
                <rect x="172" y="224" width="20" height="14" fill="#312e81" rx="2" stroke="#4f46e5" />
              </g>
            )}
            {currentStep?.id === 'external_monitor' && !isInstalled('external_monitor') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="160" y="215" width="45" height="25" fill="#4f46e5" fillOpacity="0.4" stroke="#4f46e5" strokeWidth="1.5" />
                <text x="110" y="205" fill="#818cf8" fontSize="8" fontWeight="bold">CẮM CÁP HDMI VÀO CARD MÀN HÌNH</text>
              </g>
            )}

            {/* External Keyboard plugged in */}
            {isInstalled('external_keyboard') && (
              <g id="connected-keyboard">
                <path d="M 200 72 C 200 50, 150 20, 150 0" fill="none" stroke="#10b981" strokeWidth="3" />
                <rect x="194" y="65" width="12" height="14" fill="#047857" />
              </g>
            )}
            {currentStep?.id === 'external_keyboard' && !isInstalled('external_keyboard') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="185" y="55" width="30" height="35" fill="#10b981" fillOpacity="0.3" stroke="#10b981" />
                <text x="185" y="50" fill="#10b981" fontSize="7" fontWeight="bold">BÀN PHÍM</text>
              </g>
            )}

            {/* External Mouse plugged in */}
            {isInstalled('external_mouse') && (
              <g id="connected-mouse">
                <path d="M 230 72 C 230 50, 250 20, 250 0" fill="none" stroke="#06b6d4" strokeWidth="3" />
                <rect x="224" y="65" width="12" height="14" fill="#0891b2" />
              </g>
            )}
            {currentStep?.id === 'external_mouse' && !isInstalled('external_mouse') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="215" y="55" width="30" height="35" fill="#06b6d4" fillOpacity="0.3" stroke="#06b6d4" />
                <text x="225" y="50" fill="#06b6d4" fontSize="7" fontWeight="bold">CHUỘT</text>
              </g>
            )}

            {/* External Ethernet plugged in */}
            {isInstalled('external_ethernet') && (
              <g id="connected-ethernet">
                <path d="M 130 112 C 130 150, 80 180, 80 380" fill="none" stroke="#f59e0b" strokeWidth="4" />
                <rect x="122" y="110" width="16" height="12" fill="#ca8a04" />
              </g>
            )}
            {currentStep?.id === 'external_ethernet' && !isInstalled('external_ethernet') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="110" y="95" width="40" height="35" fill="#f59e0b" fillOpacity="0.3" stroke="#f59e0b" />
                <text x="115" y="90" fill="#f59e0b" fontSize="7" fontWeight="bold">RJ45 LAN</text>
              </g>
            )}

            {/* Wi-Fi Antennas screwed in */}
            {isInstalled('external_wifi_antenna') && (
              <g id="connected-wifi-antenna">
                {/* 2 black antenna sticks branching out */}
                <line x1="130" y1="280" x2="90" y2="295" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
                <line x1="160" y1="280" x2="200" y2="295" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
              </g>
            )}
            {currentStep?.id === 'external_wifi_antenna' && !isInstalled('external_wifi_antenna') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <circle cx="145" cy="280" r="20" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="4,2" />
                <text x="120" y="260" fill="#eab308" fontSize="8" fontWeight="bold">VẶN 2 ANTEN WIFI</text>
              </g>
            )}

            {/* Power Cord plugged in */}
            {isInstalled('external_power_cord') && (
              <g id="connected-power-cord">
                {/* Thick black cord plugging in */}
                <path d="M 200 335 C 200 360, 240 380, 240 400" fill="none" stroke="#000000" strokeWidth="10" strokeLinecap="round" />
                <rect x="180" y="325" width="40" height="20" fill="#1f2937" rx="3" stroke="#111827" />
              </g>
            )}
            {currentStep?.id === 'external_power_cord' && !isInstalled('external_power_cord') && (
              <g className="cursor-pointer animate-pulse" onClick={handleInstall}>
                <rect x="155" y="310" width="90" height="50" fill="#ef4444" fillOpacity="0.2" stroke="#ef4444" strokeWidth="1.5" />
                <text x="155" y="300" fill="#ef4444" fontSize="8" fontWeight="bold">CẮM DÂY NGUỒN AC 220V</text>
              </g>
            )}
          </svg>
        )}

        {/* Action Animation Overlay */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/80 backdrop-blur-sm z-30 pointer-events-none"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50">
                <Check className="h-10 w-10 text-white stroke-[3px]" />
              </div>
              <p className="mt-3 text-lg font-bold text-emerald-400">Lắp đặt thành công!</p>
              <p className="text-xs text-zinc-400">Đã cố định linh kiện chính xác</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Rotation Control Panel (If rotation is needed for current step) */}
      {currentStep && currentStep.requiredRotation !== undefined && !success && (
        <div className="mt-4 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Component orientation preview */}
            <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center border border-zinc-700 relative overflow-hidden">
              <div
                className="transition-transform duration-300 w-8 h-8 flex items-center justify-center text-xs text-white bg-indigo-600 rounded font-bold"
                style={{ transform: `rotate(${rotation}deg)` }}
              >
                {activePart?.id === 'cpu' ? '▲' : '||'}
              </div>
              {/* Target alignment marker */}
              <div className="absolute top-1 left-1 text-[8px] text-yellow-400 font-bold">↑</div>
            </div>
            <div>
              <p className="text-xs font-semibold text-zinc-300">Căn chỉnh góc lắp ráp</p>
              <p className="text-[10px] text-zinc-500">Góc xoay hiện tại: <span className="font-mono text-zinc-300">{rotation}°</span></p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={rotateLeft}
              className="flex items-center justify-center gap-1 bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-zinc-200 rounded-lg px-3 py-2 text-xs font-medium border border-zinc-700 transition-all"
              title="Xoay trái 90°"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Xoay Trái</span>
            </button>
            <button
              onClick={rotateRight}
              className="flex items-center justify-center gap-1 bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-zinc-200 rounded-lg px-3 py-2 text-xs font-medium border border-zinc-700 transition-all"
              title="Xoay phải 90°"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Xoay Phải</span>
            </button>
            <button
              onClick={handleInstall}
              className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-lg px-4 py-2 text-xs font-bold shadow-lg shadow-indigo-600/20 transition-all"
            >
              <span>LẮP ĐẶT 📥</span>
            </button>
          </div>
        </div>
      )}

      {/* Manual installation helper if no rotation is needed */}
      {currentStep && currentStep.requiredRotation === undefined && !success && (
        <div className="mt-4 bg-zinc-900/40 p-3 rounded-xl border border-zinc-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-500 flex-shrink-0" />
            <p className="text-xs text-zinc-400">
              {['psu_screws', 'motherboard_screws', 'gpu_screws', 'wifi_card_screws', 'hdd_screws'].includes(currentStep.id)
                ? 'Hãy tìm và bấm vào các lỗ ốc nhấp nháy trên bo mạch/thùng máy để vặn vít.'
                : 'Bấm trực tiếp vào vùng nhấp nháy hoặc bấm nút Lắp đặt.'}
            </p>
          </div>
          {!['psu_screws', 'motherboard_screws', 'gpu_screws', 'wifi_card_screws', 'hdd_screws'].includes(currentStep.id) && (
            <button
              onClick={handleInstall}
              className="bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-lg px-4 py-1.5 text-xs font-bold transition-all shadow-md shadow-indigo-600/10"
            >
              Lắp Đặt
            </button>
          )}
        </div>
      )}

      {/* Error / Status Messages */}
      {error && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-rose-500/10 border border-rose-500/20 p-3 text-xs text-rose-400 animate-headShake">
          <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
