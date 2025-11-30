import React, { useState, useMemo } from 'react';
import { PartTwo } from './components/PartTwo';
import { PartThree } from './components/PartThree';
import { Part2Question, Part3Answer, UserAnswers } from './types';
import { checkGapFillAnswer } from './utils';
import { Headphones, CheckCircle2, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showScoreModal, setShowScoreModal] = useState(false);

  // --- Data ---
  const part2Questions: Part2Question[] = [
    {
      id: 8,
      intro: "You will hear two people talking about the weather.",
      question: "What does the man say?",
      options: [
        { key: "A", text: "He doesn’t think weather forecasts are accurate." },
        { key: "B", text: "He enjoys wet weather." },
        { key: "C", text: "He trusts the weather app he uses." }
      ],
      correctAnswer: "C"
    },
    {
      id: 9,
      intro: "You will hear a girl telling a friend about her dreams for the future.",
      question: "What would the girl most like to do?",
      options: [
        { key: "A", text: "teach water sports in Italy" },
        { key: "B", text: "earn a lot of money in America" },
        { key: "C", text: "work as an artist in Ireland" }
      ],
      correctAnswer: "C"
    },
    {
      id: 10,
      intro: "You will hear two siblings talking about a trip.",
      question: "What does the brother say?",
      options: [
        { key: "A", text: "The train is cheaper than the bus." },
        { key: "B", text: "The bus is cheaper than the train." },
        { key: "C", text: "The bus takes much longer than the train." }
      ],
      correctAnswer: "B"
    },
    {
      id: 11,
      intro: "You will hear a boy telling a friend about his father’s job.",
      question: "What does the boy say about it?",
      options: [
        { key: "A", text: "His father has to stay in good physical condition." },
        { key: "B", text: "His father is in dangerous situations every day." },
        { key: "C", text: "His father doesn’t get on very well with the rest of his team." }
      ],
      correctAnswer: "A"
    },
    {
      id: 12,
      intro: "You will hear two friends talking about a song.",
      question: "What does the boy say about it?",
      options: [
        { key: "A", text: "It makes him unhappy." },
        { key: "B", text: "He finds it dull." },
        { key: "C", text: "It lasts too long." }
      ],
      correctAnswer: "C"
    },
    {
      id: 13,
      intro: "You will hear two friends talking about a computer game.",
      question: "What does the girl say about it?",
      options: [
        { key: "A", text: "The story is a bit boring." },
        { key: "B", text: "The characters look very realistic." },
        { key: "C", text: "The puzzles are very easy." }
      ],
      correctAnswer: "B"
    }
  ];

  const part3CorrectAnswers: Part3Answer[] = [
    { id: 14, correctAnswers: ["front"] },
    { id: 15, correctAnswers: ["7", "seven"] },
    { id: 16, correctAnswers: ["music"] },
    { id: 17, correctAnswers: ["local"] },
    { id: 18, correctAnswers: ["thursday"] },
    { id: 19, correctAnswers: ["5", "five", "5 minutes", "five minutes"] }
  ];

  // --- Handlers ---

  const handleAnswerChange = (id: number, value: string) => {
    setAnswers(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < 12) {
      if (!window.confirm("You haven't answered all questions. Are you sure you want to finish?")) {
        return;
      }
    }
    setIsSubmitted(true);
    setShowScoreModal(true);
  };

  const handleRetry = () => {
    setIsSubmitted(false);
    setAnswers({});
    setShowScoreModal(false);
    window.scrollTo(0, 0);
  };

  // --- Calculation ---

  const scoreData = useMemo(() => {
    let correct = 0;
    const total = part2Questions.length + part3CorrectAnswers.length;

    // Check Part 2
    part2Questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });

    // Check Part 3
    part3CorrectAnswers.forEach(q => {
      if (checkGapFillAnswer(answers[q.id] || '', q.correctAnswers)) correct++;
    });

    const finalScore = (correct / total) * 10;
    
    return {
      correct,
      total,
      finalScore: Number.isInteger(finalScore) ? finalScore : finalScore.toFixed(1)
    };
  }, [answers, isSubmitted]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
                <Headphones size={24} />
            </div>
            <div>
                <h1 className="font-bold text-gray-900 text-lg leading-tight">PET Listening Practice</h1>
                <p className="text-xs text-gray-500">Test 2 • Parts 2 & 3</p>
            </div>
          </div>
          {isSubmitted && (
            <div className="text-right">
                <span className="block text-xs text-gray-500 uppercase font-bold tracking-wider">Score</span>
                <span className={`text-xl font-bold ${Number(scoreData.finalScore) >= 7 ? 'text-green-600' : 'text-indigo-600'}`}>
                    {scoreData.finalScore}/10
                </span>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <PartTwo 
          questions={part2Questions} 
          answers={answers} 
          isSubmitted={isSubmitted} 
          onAnswerChange={handleAnswerChange} 
        />
        
        <PartThree 
          correctData={part3CorrectAnswers} 
          answers={answers} 
          isSubmitted={isSubmitted} 
          onAnswerChange={handleAnswerChange}
        />
      </main>

      {/* Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
            <div className="text-sm text-gray-500 hidden sm:block">
                {Object.keys(answers).length} / 12 questions answered
            </div>
            {!isSubmitted ? (
                <button 
                    onClick={handleSubmit}
                    className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                    <CheckCircle2 size={20} />
                    Finish & Check Answers
                </button>
            ) : (
                <button 
                    onClick={handleRetry}
                    className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                    <RotateCcw size={20} />
                    Reset Test
                </button>
            )}
        </div>
      </div>

      {/* Score Modal */}
      {showScoreModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl transform transition-all animate-bounce-subtle">
            <div className="text-center">
              <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4 ${Number(scoreData.finalScore) >= 5 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {Number(scoreData.finalScore) >= 5 ? <CheckCircle2 size={40} /> : <Headphones size={40} />}
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{scoreData.finalScore} / 10</h2>
              <p className="text-gray-500 mb-6">
                You got {scoreData.correct} out of {scoreData.total} correct.
              </p>
              
              <button 
                onClick={() => setShowScoreModal(false)}
                className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Review Answers
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
