/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AssemblyStep, PCPart, AppMode } from './types';
import {
  INITIAL_STEPS,
  PC_PARTS_INFO,
  QUIZ_QUESTIONS,
  FREE_BUILD_COMPONENTS
} from './data/componentsData';
import { sfx } from './lib/sound';
import Header from './components/Header';
import CaseCanvas from './components/CaseCanvas';
import InstructionPanel from './components/InstructionPanel';
import PartsBin from './components/PartsBin';
import QuizSection from './components/QuizSection';
import BuildTierSelector from './components/BuildTierSelector';
import ComponentsLibrary from './components/ComponentsLibrary';
import { CheckCircle2, Play, RefreshCw, Cpu, Award, Zap, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [mode, setMode] = useState<AppMode>('tutorial');
  const [steps, setSteps] = useState<AssemblyStep[]>(() => {
    // Deep clone steps
    return JSON.parse(JSON.stringify(INITIAL_STEPS));
  });
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [installedParts, setInstalledParts] = useState<string[]>([]);
  const [canvasRotation, setCanvasRotation] = useState<number>(0);
  const [isBooted, setIsBooted] = useState<boolean>(false);
  const [activeModuleId, setActiveModuleId] = useState<string>('motherboard');
  const [showCelebration, setShowCelebration] = useState<boolean>(false);

  // Auto-align step index when active module changes
  useEffect(() => {
    const firstUncompletedInModule = steps.findIndex(
      (s) => s.module === activeModuleId && !s.completed
    );
    if (firstUncompletedInModule !== -1) {
      setCurrentStepIndex(firstUncompletedInModule);
    } else {
      // If all completed in module, find the first step of this module to show details
      const firstInModule = steps.findIndex((s) => s.module === activeModuleId);
      if (firstInModule !== -1) {
        setCurrentStepIndex(firstInModule);
      }
    }
    // Reset active part rotation
    setCanvasRotation(0);
  }, [activeModuleId, steps]);

  // Handle successful installation of the active part
  const handleInstallSuccess = () => {
    const currentStep = steps[currentStepIndex];
    if (!currentStep) return;

    // Mark current step as completed
    const updatedSteps = [...steps];
    updatedSteps[currentStepIndex].completed = true;
    setSteps(updatedSteps);

    // Add part to installed list
    if (!installedParts.includes(currentStep.partId)) {
      setInstalledParts((prev) => [...prev, currentStep.partId]);
    }

    // Check if everything is assembled
    const allDone = updatedSteps.every((s) => s.completed);
    if (allDone) {
      setIsBooted(true);
      setShowCelebration(true);
      sfx.playBoot();
      return;
    }

    // Advance to the next step
    // Find the next uncompleted step in the CURRENT module
    const nextInModule = updatedSteps.findIndex(
      (s, idx) => idx > currentStepIndex && s.module === activeModuleId && !s.completed
    );

    if (nextInModule !== -1) {
      setCurrentStepIndex(nextInModule);
    } else {
      // Find any uncompleted step in the entire list
      const nextUncompleted = updatedSteps.findIndex((s) => !s.completed);
      if (nextUncompleted !== -1) {
        // Switch active module to that step's module
        setActiveModuleId(updatedSteps[nextUncompleted].module);
      }
    }

    // Reset rotation for the next part
    setCanvasRotation(0);
  };

  // Switch to a specific module
  const handleModuleChange = (moduleId: string) => {
    sfx.playClick();
    setActiveModuleId(moduleId);
  };

  // Reset the entire simulator
  const handleResetTutorial = () => {
    sfx.playClick();
    setSteps(JSON.parse(JSON.stringify(INITIAL_STEPS)));
    setInstalledParts([]);
    setCurrentStepIndex(0);
    setCanvasRotation(0);
    setIsBooted(false);
    setActiveModuleId('motherboard');
    setShowCelebration(false);
  };

  const activeStep = steps[currentStepIndex] && steps[currentStepIndex].module === activeModuleId 
    ? steps[currentStepIndex] 
    : null;

  // Parts list belonging to the current module to show in the parts tray
  const currentModuleParts = PC_PARTS_INFO.filter((p) => {
    // Find if this part is needed in any step of the current module
    return INITIAL_STEPS.some((s) => s.module === activeModuleId && s.partId === p.id);
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans" id="app-root">
      {/* Navigation Header */}
      <Header currentMode={mode} setMode={setMode} resetTutorial={handleResetTutorial} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        
        {/* TUTORIAL MODE */}
        {mode === 'tutorial' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="tutorial-workspace">
            {/* Left side: Instructions & Step Progress (4 cols) */}
            <div className="lg:col-span-5 flex flex-col">
              <InstructionPanel
                steps={steps}
                currentStepIndex={currentStepIndex}
                activeModuleId={activeModuleId}
                setActiveModule={handleModuleChange}
                partsInfo={PC_PARTS_INFO}
              />
            </div>

            {/* Right side: Case Canvas Graphics (8 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <CaseCanvas
                currentStep={activeStep}
                installedParts={installedParts}
                rotation={canvasRotation}
                setRotation={setCanvasRotation}
                onInstallSuccess={handleInstallSuccess}
                isBooted={isBooted}
                partsInfo={PC_PARTS_INFO}
              />
            </div>

            {/* Bottom: Parts Bin tray (12 cols) */}
            <div className="lg:col-span-12">
              <PartsBin
                currentStep={activeStep}
                partsList={currentModuleParts}
                installedParts={installedParts}
                activeModuleId={activeModuleId}
              />
            </div>
          </div>
        )}

        {/* FREE BUILD WORKSHOP */}
        {mode === 'free_build' && (
          <BuildTierSelector components={FREE_BUILD_COMPONENTS} />
        )}

        {/* QUIZ PORTAL */}
        {mode === 'quiz' && (
          <QuizSection questions={QUIZ_QUESTIONS} />
        )}

        {/* HARDWARE DICTIONARY */}
        {mode === 'components_library' && (
          <ComponentsLibrary partsList={PC_PARTS_INFO} />
        )}
      </main>

      {/* Celebration Popup Modal when PC boots successfully */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-zinc-950/90 backdrop-blur-md flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-xl w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 text-center space-y-6 shadow-2xl"
              id="celebration-card"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600/10 border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
                <Zap className="h-8 w-8 text-indigo-400 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-white">Khởi Động Thành Công! 🎉</h2>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-md mx-auto">
                  Chúc mừng bạn đã hoàn tất 100% quy trình lắp ráp một chiếc máy tính hoàn chỉnh theo tiêu chuẩn của Cisco IT Essentials Virtual Desktop!
                </p>
              </div>

              {/* Specs of built PC */}
              <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-4 text-left font-mono text-xs text-zinc-400 space-y-1">
                <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider mb-2">Thông số hệ thống đã lắp</p>
                <p><span className="text-zinc-500">CPU:</span> Intel Core i5-13400 (LGA1700)</p>
                <p><span className="text-zinc-500">RAM:</span> 16GB Dual-Channel Kingston Fury Beast 3200MHz</p>
                <p><span className="text-zinc-500">GPU:</span> NVIDIA GeForce RTX 3060 12GB Dual Fan</p>
                <p><span className="text-zinc-500">Storage:</span> Seagate Barracuda 1TB HDD SATA3</p>
                <p><span className="text-zinc-500">Power:</span> Corsair CV650 80 Plus Bronze</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => setShowCelebration(false)}
                  className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all shadow-md shadow-indigo-600/20 active:scale-95"
                >
                  Khám phá thêm
                </button>
                <button
                  onClick={handleResetTutorial}
                  className="w-full sm:w-auto bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold px-6 py-2.5 rounded-xl text-sm transition-all border border-zinc-700 active:scale-95"
                >
                  Lắp ráp lại từ đầu
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* App Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-6 text-center text-xs text-zinc-600 font-mono">
        <p>IT Essentials Virtual Desktop PC Assembly Simulation © 2026. Designed with extreme precision.</p>
      </footer>
    </div>
  );
}
