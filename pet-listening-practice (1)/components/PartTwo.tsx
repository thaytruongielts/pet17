import React from 'react';
import { Part2Question, UserAnswers } from '../types';
import { AudioPlayer } from './AudioPlayer';
import { Check, X } from 'lucide-react';

interface PartTwoProps {
  questions: Part2Question[];
  answers: UserAnswers;
  isSubmitted: boolean;
  onAnswerChange: (id: number, value: string) => void;
}

export const PartTwo: React.FC<PartTwoProps> = ({ questions, answers, isSubmitted, onAnswerChange }) => {
  const iframeSrc = "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2221382462&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8 mb-8">
      <div className="border-b border-gray-200 pb-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Part 2</h2>
        <p className="text-gray-600 mt-2">Questions 8-13</p>
        <p className="text-gray-500 text-sm mt-1">For each question, choose the correct answer.</p>
      </div>

      <AudioPlayer src={iframeSrc} title="Part 2 Audio" />

      <div className="space-y-8">
        {questions.map((q) => {
          const userAnswer = answers[q.id];
          const isCorrect = userAnswer === q.correctAnswer;
          
          return (
            <div key={q.id} className="p-4 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-3 mb-3">
                <span className="font-bold text-indigo-600 min-w-[1.5rem]">{q.id}</span>
                <div>
                  <p className="font-medium text-gray-900 mb-1">{q.intro}</p>
                  <p className="text-gray-700 italic">{q.question}</p>
                </div>
              </div>

              <div className="ml-9 space-y-2">
                {q.options.map((option) => {
                  const isSelected = userAnswer === option.key;
                  let optionClass = "flex items-center p-3 rounded-lg border cursor-pointer transition-all ";
                  
                  if (isSubmitted) {
                    if (isSelected) {
                      optionClass += isCorrect 
                        ? "bg-green-50 border-green-200 text-green-800" 
                        : "bg-red-50 border-red-200 text-red-800";
                    } else {
                        optionClass += "bg-white border-gray-200 opacity-60";
                    }
                  } else {
                    optionClass += isSelected
                      ? "bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm"
                      : "bg-white border-gray-200 hover:border-indigo-300 hover:bg-gray-50";
                  }

                  return (
                    <label key={option.key} className={optionClass}>
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={option.key}
                        checked={isSelected}
                        onChange={() => !isSubmitted && onAnswerChange(q.id, option.key)}
                        disabled={isSubmitted}
                        className="hidden"
                      />
                      <div className="flex items-center w-full">
                        <span className={`flex items-center justify-center w-6 h-6 rounded-full border mr-3 text-xs font-bold ${
                          isSelected 
                            ? (isSubmitted 
                                ? (isCorrect ? "bg-green-500 border-green-500 text-white" : "bg-red-500 border-red-500 text-white") 
                                : "bg-indigo-600 border-indigo-600 text-white")
                            : "border-gray-300 text-gray-500"
                        }`}>
                          {option.key}
                        </span>
                        <span className="flex-grow">{option.text}</span>
                        {isSubmitted && isSelected && (
                            <div className="ml-2">
                                {isCorrect ? <Check size={20} className="text-green-600" /> : <X size={20} className="text-red-600" />}
                            </div>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
