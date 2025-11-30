import React from 'react';
import { Part3Answer, UserAnswers } from '../types';
import { AudioPlayer } from './AudioPlayer';
import { checkGapFillAnswer } from '../utils';
import { Check, X } from 'lucide-react';

interface PartThreeProps {
  answers: UserAnswers;
  correctData: Part3Answer[];
  isSubmitted: boolean;
  onAnswerChange: (id: number, value: string) => void;
}

export const PartThree: React.FC<PartThreeProps> = ({ answers, correctData, isSubmitted, onAnswerChange }) => {
  const iframeSrc = "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2221383932&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true";

  const renderInput = (id: number) => {
    const value = answers[id] || '';
    const correctInfo = correctData.find(d => d.id === id);
    const isCorrect = correctInfo ? checkGapFillAnswer(value, correctInfo.correctAnswers) : false;

    let inputClass = "border-b-2 px-2 py-0.5 mx-1 outline-none transition-colors w-32 sm:w-48 text-center font-medium ";
    
    if (isSubmitted) {
      inputClass += isCorrect 
        ? "border-green-500 bg-green-50 text-green-800" 
        : "border-red-500 bg-red-50 text-red-800";
    } else {
      inputClass += "border-gray-400 focus:border-indigo-600 hover:border-gray-600 bg-transparent text-indigo-900";
    }

    return (
      <span className="inline-flex flex-col align-middle relative">
        <span className="flex items-center">
            <span className="text-xs font-bold text-gray-500 mr-1">({id})</span>
            <input
            type="text"
            value={value}
            onChange={(e) => onAnswerChange(id, e.target.value)}
            disabled={isSubmitted}
            className={inputClass}
            autoComplete="off"
            />
            {isSubmitted && (
                <span className="absolute -right-6 top-1">
                    {isCorrect ? <Check size={18} className="text-green-600" /> : <X size={18} className="text-red-600" />}
                </span>
            )}
        </span>
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8 mb-24">
      <div className="border-b border-gray-200 pb-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Part 3</h2>
        <p className="text-gray-600 mt-2">Questions 14-19</p>
        <p className="text-gray-500 text-sm mt-1">For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.</p>
      </div>

      <AudioPlayer src={iframeSrc} title="Part 3 Audio" />

      <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 shadow-inner">
        <h3 className="text-center text-xl font-bold text-gray-800 mb-6 uppercase tracking-wide border-b border-orange-200 pb-4">
          Welcome to the Resort!
        </h3>

        <div className="space-y-6 text-gray-800 leading-relaxed max-w-2xl mx-auto">
            
            <div>
                <h4 className="font-bold text-gray-900 mb-2">Meals</h4>
                <p className="mb-2">
                    Meals will be served in the dining room which is located at the {renderInput(14)} of the hotel.
                </p>
                <div className="grid grid-cols-[100px_1fr] gap-y-2 ml-4">
                    <span className="font-medium">Breakfast</span>
                    <span>{renderInput(15)} a.m. – 9 a.m.</span>
                    
                    <span className="font-medium">Lunch</span>
                    <span>12 p.m. – 3 p.m.</span>
                    
                    <span className="font-medium">Dinner</span>
                    <span>8 p.m. – 11 p.m. (includes traditional {renderInput(16)} twice a week)</span>
                </div>
            </div>

            <div>
                <h4 className="font-bold text-gray-900 mb-2">Family Activities</h4>
                
                <div className="mb-3">
                    <p className="font-semibold italic mb-1">Mornings</p>
                    <ul className="list-disc ml-8 space-y-1">
                        <li>Trips include visits to {renderInput(17)} ruins and monuments.</li>
                        <li>Visit to an outdoor market every {renderInput(18)}</li>
                    </ul>
                </div>

                <div>
                    <p className="font-semibold italic mb-1">Afternoons</p>
                    <ul className="list-disc ml-8 space-y-1">
                        <li>Visit the beach (only {renderInput(19)} away)</li>
                        <li>Stay by the hotel swimming pool</li>
                    </ul>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};
