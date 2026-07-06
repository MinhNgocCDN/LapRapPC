/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { sfx } from '../lib/sound';
import { Check, X, Award, RefreshCw, ChevronRight, HelpCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuizSectionProps {
  questions: QuizQuestion[];
}

export default function QuizSection({ questions }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const activeQuestion = questions[currentIndex];

  const handleSelectAnswer = (optionIdx: number) => {
    if (selectedAnswer !== null) return; // Prevent double selecting
    setSelectedAnswer(optionIdx);
    setShowExplanation(true);

    if (optionIdx === activeQuestion.correctAnswerIndex) {
      sfx.playSuccess();
      setScore((s) => s + 1);
    } else {
      sfx.playError();
    }
  };

  const handleNextQuestion = () => {
    sfx.playClick();
    setSelectedAnswer(null);
    setShowExplanation(false);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    sfx.playClick();
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowExplanation(false);
    setIsFinished(false);
  };

  const getPerformanceMessage = (score: number, total: number) => {
    const ratio = score / total;
    if (ratio === 1) return { title: 'Xuất Sắc! Kỹ Sư Phần Cứng', desc: 'Bạn đã nắm vững toàn bộ kiến thức nâng cao về lắp ráp và chuẩn hóa máy tính theo tiêu chuẩn IT Essentials!' };
    if (ratio >= 0.7) return { title: 'Rất Tốt! Chuyên Gia Phần Cứng', desc: 'Kiến thức phần cứng của bạn cực kỳ vững vàng. Hãy làm lại để đạt điểm tuyệt đối nhé!' };
    if (ratio >= 0.4) return { title: 'Đang Tiến Bộ Tốt', desc: 'Bạn đã hiểu các khái niệm cơ bản. Hãy dành thêm chút thời gian thực hành lắp ráp để hiểu sâu hơn.' };
    return { title: 'Cần Ôn Tập Thêm', desc: 'Hãy trải nghiệm Chế độ Mô phỏng Lắp ráp và Thư viện linh kiện để ghi nhớ cấu trúc phần cứng máy tính tốt hơn.' };
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-950 p-6 md:p-8 shadow-2xl" id="quiz-container">
      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key="active-question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Quiz Header */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Câu hỏi {currentIndex + 1} / {questions.length}
                </span>
              </div>
              <div className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-400 font-semibold border border-zinc-850">
                Điểm số: <span className="font-mono text-indigo-400">{score}</span>
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white leading-relaxed">
                {activeQuestion.question}
              </h3>
            </div>

            {/* Options List */}
            <div className="space-y-3" id="quiz-options">
              {activeQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswer === idx;
                const isCorrectAnswer = idx === activeQuestion.correctAnswerIndex;
                const isWrongSelection = isSelected && !isCorrectAnswer;
                
                let buttonStyle = 'bg-zinc-900/30 border-zinc-850 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900/60';
                if (selectedAnswer !== null) {
                  if (isCorrectAnswer) {
                    buttonStyle = 'bg-emerald-950/20 border-emerald-500 text-emerald-300 ring-1 ring-emerald-500/20';
                  } else if (isWrongSelection) {
                    buttonStyle = 'bg-rose-950/20 border-rose-500 text-rose-300 ring-1 ring-rose-500/20';
                  } else {
                    buttonStyle = 'bg-zinc-900/10 border-zinc-900/50 text-zinc-600';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedAnswer !== null}
                    onClick={() => handleSelectAnswer(idx)}
                    className={`w-full flex items-center justify-between text-left p-4 rounded-xl border text-sm font-medium transition-all ${buttonStyle}`}
                  >
                    <span className="flex-1 pr-4">{option}</span>
                    <div className="flex-shrink-0">
                      {selectedAnswer !== null && isCorrectAnswer && (
                        <div className="h-5 w-5 rounded-full bg-emerald-500 flex items-center justify-center">
                          <Check className="h-3 w-3 text-white stroke-[3px]" />
                        </div>
                      )}
                      {selectedAnswer !== null && isWrongSelection && (
                        <div className="h-5 w-5 rounded-full bg-rose-500 flex items-center justify-center">
                          <X className="h-3 w-3 text-white stroke-[3px]" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explanation & Next Controls */}
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="rounded-xl bg-indigo-950/10 border border-indigo-500/15 p-4 text-xs leading-relaxed text-zinc-300">
                  <span className="font-bold text-indigo-400 block mb-1 uppercase tracking-wider text-[10px]">
                    Giải thích đáp án:
                  </span>
                  {activeQuestion.explanation}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={handleNextQuestion}
                    className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-xl px-5 py-2.5 text-sm font-bold shadow-lg shadow-indigo-600/20 transition-all"
                  >
                    <span>
                      {currentIndex === questions.length - 1 ? 'Xem Kết Quả' : 'Câu Kế Tiếp'}
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="quiz-results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-6"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-indigo-600/10 border border-indigo-500/20 shadow-xl shadow-indigo-500/5">
              <Award className="h-10 w-10 text-indigo-400" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">
                {getPerformanceMessage(score, questions.length).title}
              </h3>
              <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed">
                {getPerformanceMessage(score, questions.length).desc}
              </p>
            </div>

            {/* Score Ring visualizer */}
            <div className="py-4">
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    stroke="#18181b"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    stroke="#4f46e5"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 54}
                    strokeDashoffset={2 * Math.PI * 54 * (1 - score / questions.length)}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-white">{score} / {questions.length}</span>
                  <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">Đúng</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={handleRestartQuiz}
                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 rounded-xl px-5 py-3 text-sm font-bold active:scale-95 transition-all"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Làm lại trắc nghiệm</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
