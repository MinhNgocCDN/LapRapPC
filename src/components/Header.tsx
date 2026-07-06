/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppMode } from '../types';
import { Cpu, HelpCircle, GraduationCap, Library } from 'lucide-react';

interface HeaderProps {
  currentMode: AppMode;
  setMode: (mode: AppMode) => void;
  resetTutorial: () => void;
}

export default function Header({ currentMode, setMode, resetTutorial }: HeaderProps) {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950 px-6 py-4" id="app-header">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 shadow-lg shadow-indigo-500/20">
            <Cpu className="h-6 w-6 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              IT Essentials PC Assembly
              <span className="hidden md:inline rounded bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-400 border border-indigo-500/20">
                Virtual Desktop Simulator
              </span>
            </h1>
            <p className="text-xs text-zinc-400">
              Mô phỏng lắp ráp máy tính thực tế theo tiêu chuẩn Cisco IT Essentials
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2" id="nav-menu">
          <button
            id="tab-tutorial"
            onClick={() => setMode('tutorial')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
              currentMode === 'tutorial'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>Mô Phỏng Lắp Ráp</span>
          </button>

          <button
            id="tab-free-build"
            onClick={() => setMode('free_build')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
              currentMode === 'free_build'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <Cpu className="h-4 w-4" />
            <span>Phòng Tự Do</span>
          </button>

          <button
            id="tab-quiz"
            onClick={() => setMode('quiz')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
              currentMode === 'quiz'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            <span>Trắc Nghiệm Kiến Thức</span>
          </button>

          <button
            id="tab-library"
            onClick={() => setMode('components_library')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
              currentMode === 'components_library'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <Library className="h-4 w-4" />
            <span>Thư Viện Linh Kiện</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
