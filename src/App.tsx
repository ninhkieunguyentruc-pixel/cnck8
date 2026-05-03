/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Trophy, 
  ChevronRight, 
  Clock, 
  BookOpen,
  PieChart,
  Target
} from 'lucide-react';
import { QUESTIONS, Question } from './constants';

const App: React.FC = () => {
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(new Array(QUESTIONS.length).fill(null));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [startTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: number;
    if (!isSubmitted) {
      interval = window.setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTime, isSubmitted]);

  const handlePick = (questionIndex: number, optionIndex: number) => {
    if (userAnswers[questionIndex] !== null && !isSubmitted) return;
    
    const newAnswers = [...userAnswers];
    newAnswers[questionIndex] = optionIndex;
    setUserAnswers(newAnswers);

    // Auto-scroll to next non-answered question if not submitted
    if (!isSubmitted) {
      setTimeout(() => {
        const nextIdx = newAnswers.findIndex((a, idx) => a === null && idx > questionIndex);
        if (nextIdx !== -1) {
          const nextEl = document.getElementById(`question-${nextIdx}`);
          nextEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 400);
    }
  };

  const submitQuiz = () => {
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetQuiz = () => {
    setUserAnswers(new Array(QUESTIONS.length).fill(null));
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const correctCount = userAnswers.reduce((acc, curr, idx) => 
    acc + (curr === QUESTIONS[idx].a ? 1 : 0), 0);
  
  const scorePercentage = ((correctCount / QUESTIONS.length) * 100).toFixed(1);
  const answeredCount = userAnswers.filter(a => a !== null).length;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <BookOpen size={20} />
            </div>
            <div>
              <h1 className="font-bold text-lg text-slate-900 leading-tight">Tin8CK Quiz</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Technology Class 8</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full text-sm font-medium">
              <Clock size={16} />
              {formatTime(elapsedTime)}
            </div>
            <div className="flex items-center gap-1.5 text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full text-sm font-bold">
              <Target size={16} />
              {answeredCount}/{QUESTIONS.length}
            </div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="h-1 w-full bg-slate-100 overflow-hidden">
          <motion.div 
            className="h-full bg-indigo-600"
            initial={{ width: 0 }}
            animate={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              {QUESTIONS.map((q, qIdx) => (
                <QuestionCard
                  key={qIdx}
                  id={`question-${qIdx}`}
                  question={q}
                  index={qIdx}
                  selectedOption={userAnswers[qIdx]}
                  onPick={(oIdx) => handlePick(qIdx, oIdx)}
                  isReview={false}
                />
              ))}

              <div className="pt-8 flex flex-col items-center gap-4">
                <button
                  onClick={submitQuiz}
                  disabled={answeredCount === 0}
                  className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 shadow-xl shadow-indigo-100"
                >
                  <span className="flex items-center">
                    Nộp bài trắc nghiệm
                    <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                <p className="text-sm text-slate-400">Vui lòng hoàn thành tất cả các câu hỏi trước khi nộp.</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <section className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 text-center border border-slate-100 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                
                <div className="mb-6 inline-flex p-4 bg-indigo-50 text-indigo-600 rounded-full">
                  <Trophy size={48} />
                </div>
                
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Kết quả bài làm</h2>
                <p className="text-slate-500 mb-8 max-w-sm mx-auto">Chúc mừng bạn đã hoàn thành bài trắc nghiệm Technology 8!</p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-sm text-slate-500 font-medium mb-1">Đúng</p>
                    <p className="text-2xl font-bold text-emerald-600">{correctCount}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-sm text-slate-500 font-medium mb-1">Tỷ lệ</p>
                    <p className="text-2xl font-bold text-indigo-600">{scorePercentage}%</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 col-span-2 sm:col-span-1">
                    <p className="text-sm text-slate-500 font-medium mb-1">Thời gian</p>
                    <p className="text-2xl font-bold text-slate-700">{formatTime(elapsedTime)}</p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                  <button
                    onClick={resetQuiz}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
                  >
                    <RotateCcw size={18} />
                    Làm lại từ đầu
                  </button>
                </div>
              </section>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <PieChart size={24} className="text-indigo-500" />
                  Xem lại chi tiết
                </h3>
                {QUESTIONS.map((q, qIdx) => (
                  <QuestionCard
                    key={qIdx}
                    question={q}
                    index={qIdx}
                    selectedOption={userAnswers[qIdx]}
                    onPick={() => {}}
                    isReview={true}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

interface QuestionCardProps {
  id?: string;
  question: Question;
  index: number;
  selectedOption: number | null;
  onPick: (idx: number) => void;
  isReview: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ id, question, index, selectedOption, onPick, isReview }) => {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`bg-white rounded-2xl p-5 sm:p-6 shadow-sm border ${
        isReview && selectedOption !== question.a ? 'border-red-100' : 'border-slate-100'
      }`}
    >
      <div className="flex items-start gap-4 mb-4">
        <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
          {index + 1}
        </span>
        <h4 className="font-semibold text-slate-800 leading-snug pt-1">{question.q}</h4>
      </div>

      <div className="grid gap-2">
        {question.o.map((option, oIdx) => {
          const isSelected = selectedOption === oIdx;
          const isCorrect = oIdx === question.a;
          
          let stateStyles = "border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30";
          let icon = null;

          if (isReview || selectedOption !== null) {
            if (isCorrect) {
              stateStyles = "bg-emerald-50 border-emerald-200 text-emerald-700 ring-2 ring-emerald-500 ring-inset shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]";
              icon = <CheckCircle2 size={18} className="text-emerald-600" />;
            } else if (isSelected) {
              stateStyles = "bg-rose-50 border-rose-200 text-rose-700 ring-2 ring-rose-500 ring-inset";
              icon = <XCircle size={18} className="text-rose-600" />;
            }
          } else if (isSelected) {
            stateStyles = "bg-indigo-50 border-indigo-200 text-indigo-700 ring-2 ring-indigo-500 ring-inset";
          }

          return (
            <button
              key={oIdx}
              onClick={() => onPick(oIdx)}
              disabled={selectedOption !== null && !isReview}
              className={`flex items-center justify-between text-left p-4 rounded-xl border-2 transition-all duration-200 group relative ${stateStyles}`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold border ${
                  isSelected ? 'bg-current text-white border-transparent' : 'bg-slate-100 text-slate-400 border-slate-200 group-hover:border-indigo-300'
                }`}>
                  {String.fromCharCode(65 + oIdx)}
                </span>
                <span className="font-medium text-sm sm:text-base leading-tight">{option}</span>
              </div>
              <div className="flex-shrink-0 ml-2">
                {icon}
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default App;
