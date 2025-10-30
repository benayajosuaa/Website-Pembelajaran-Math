"use client";

import React, { useState } from 'react';
import { Volume2, ChevronLeft, ChevronRight } from 'lucide-react';

export default function InteractiveLearning() {
  const [readingIndex, setReadingIndex] = useState(0);
  const [numberIndex, setNumberIndex] = useState(0);
  const [mathIndex, setMathIndex] = useState(0);
  const [currentSection, setCurrentSection] = useState('reading');

  // Data Alphabet dengan warna baru yang lebih playful
  const alphabetData = [
    { letter: 'A', word: 'AYAM', image: '🐔', color: 'bg-yellow-400' },
    { letter: 'B', word: 'BOLA', image: '⚽', color: 'bg-sky-400' },
    { letter: 'C', word: 'CICAK', image: '🦎', color: 'bg-lime-400' },
    { letter: 'D', word: 'DADU', image: '🎲', color: 'bg-rose-400' },
    { letter: 'E', word: 'EKOR', image: '🦊', color: 'bg-orange-400' },
    { letter: 'F', word: 'FOTO', image: '📷', color: 'bg-violet-400' },
    { letter: 'G', word: 'GAJAH', image: '🐘', color: 'bg-emerald-400' },
    { letter: 'H', word: 'HARIMAU', image: '🐯', color: 'bg-amber-500' },
    { letter: 'I', word: 'IKAN', image: '🐟', color: 'bg-cyan-400' },
    { letter: 'J', word: 'JERUK', image: '🍊', color: 'bg-orange-500' },
    { letter: 'K', word: 'KUCING', image: '🐱', color: 'bg-pink-400' },
    { letter: 'L', word: 'LILIN', image: '🕯️', color: 'bg-teal-400' },
    { letter: 'M', word: 'MANGGA', image: '🥭', color: 'bg-lime-500' },
    { letter: 'N', word: 'NANAS', image: '🍍', color: 'bg-yellow-400' },
    { letter: 'O', word: 'OBOR', image: '🔦', color: 'bg-slate-400' },
    { letter: 'P', word: 'PENSIL', image: '✏️', color: 'bg-fuchsia-400' },
    { letter: 'Q', word: 'QUEEN', image: '👑', color: 'bg-amber-400' },
    { letter: 'R', word: 'ROTI', image: '🍞', color: 'bg-orange-400' },
    { letter: 'S', word: 'SAPI', image: '🐄', color: 'bg-sky-400' },
    { letter: 'T', word: 'TOPI', image: '🎩', color: 'bg-indigo-400' },
    { letter: 'U', word: 'ULAR', image: '🐍', color: 'bg-green-500' },
    { letter: 'V', word: 'VILLA', image: '🏠', color: 'bg-rose-400' },
    { letter: 'W', word: 'WAJAN', image: '🍳', color: 'bg-gray-400' },
    { letter: 'X', word: 'XYLOPHONE', image: '🎹', color: 'bg-violet-500' },
    { letter: 'Y', word: 'YOGA', image: '🧘', color: 'bg-cyan-400' },
    { letter: 'Z', word: 'ZEBRA', image: '🦓', color: 'bg-lime-400' }
  ];

  // Data Angka dengan warna baru
  const numberData = Array.from({ length: 20 }, (_, i) => {
    const numbers = ['SATU', 'DUA', 'TIGA', 'EMPAT', 'LIMA', 'ENAM', 'TUJUH', 'DELAPAN', 'SEMBILAN', 'SEPULUH', 'SEBELAS', 'DUA BELAS', 'TIGA BELAS', 'EMPAT BELAS', 'LIMA BELAS', 'ENAM BELAS', 'TUJUH BELAS', 'DELAPAN BELAS', 'SEMBILAN BELAS', 'DUA PULUH'];
    const colors = ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-orange-400', 'bg-purple-400', 'bg-pink-400', 'bg-sky-400', 'bg-lime-400', 'bg-teal-400'];
    return {
      number: (i + 1).toString(),
      word: numbers[i],
      image: `${i + 1}️⃣`,
      color: colors[i % colors.length]
    };
  });

  // Data Matematika dengan warna baru
  const mathData = [
    { num1: 2, operator: '+', num2: 3, result: 5, type: 'Penjumlahan', color: 'bg-green-500' },
    { num1: 5, operator: '+', num2: 4, result: 9, type: 'Penjumlahan', color: 'bg-green-500' },
    { num1: 8, operator: '+', num2: 7, result: 15, type: 'Penjumlahan', color: 'bg-green-500' },
    { num1: 9, operator: '-', num2: 3, result: 6, type: 'Pengurangan', color: 'bg-sky-500' },
    { num1: 15, operator: '-', num2: 7, result: 8, type: 'Pengurangan', color: 'bg-sky-500' },
    { num1: 10, operator: '-', num2: 4, result: 6, type: 'Pengurangan', color: 'bg-sky-500' },
    { num1: 3, operator: '×', num2: 4, result: 12, type: 'Perkalian', color: 'bg-violet-500' },
    { num1: 5, operator: '×', num2: 2, result: 10, type: 'Perkalian', color: 'bg-violet-500' },
    { num1: 6, operator: '×', num2: 2, result: 12, type: 'Perkalian', color: 'bg-violet-500' },
    { num1: 10, operator: '÷', num2: 2, result: 5, type: 'Pembagian', color: 'bg-orange-500' },
    { num1: 12, operator: '÷', num2: 3, result: 4, type: 'Pembagian', color: 'bg-orange-500' },
    { num1: 20, operator: '÷', num2: 4, result: 5, type: 'Pembagian', color: 'bg-orange-500' }
  ];

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const spellWord = (word: string) => {
    const letters = word.split('');
    let spelledText = letters.join('. ') + '. ' + word;
    speak(spelledText);
  };

  const getNumberWord = (num: number): string => {
    const words = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas', 'dua belas', 'tiga belas', 'empat belas', 'lima belas', 'enam belas', 'tujuh belas', 'delapan belas', 'sembilan belas', 'dua puluh'];
    return words[num] || num.toString();
  };

  const getOperatorWord = (op: '+' | '-' | '×' | '÷'): string => {
    return { '+': 'ditambah', '-': 'dikurang', '×': 'dikali', '÷': 'dibagi' }[op] || op;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-rose-200 to-cyan-200 p-4 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6 pt-4 md:pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2 drop-shadow-lg">
            🎨 Belajar Sambil Bermain 🎨
          </h1>
          <p className="text-lg md:text-xl text-gray-600 drop-shadow">Website Pembelajaran Interaktif untuk Anak</p>
        </div>

        <div className="flex justify-center gap-2 md:gap-4 mb-8 flex-wrap">
          <button onClick={() => setCurrentSection('reading')} className={`px-4 py-2 md:px-8 md:py-4 rounded-full font-bold text-base md:text-xl shadow-lg transform transition-all hover:scale-105 ${currentSection === 'reading' ? 'bg-white text-yellow-600' : 'bg-yellow-500 text-white'}`}>
            📖 Membaca
          </button>
          <button onClick={() => setCurrentSection('numbers')} className={`px-4 py-2 md:px-8 md:py-4 rounded-full font-bold text-base md:text-xl shadow-lg transform transition-all hover:scale-105 ${currentSection === 'numbers' ? 'bg-white text-sky-600' : 'bg-sky-500 text-white'}`}>
            🔢 Angka
          </button>
          <button onClick={() => setCurrentSection('math')} className={`px-4 py-2 md:px-8 md:py-4 rounded-full font-bold text-base md:text-xl shadow-lg transform transition-all hover:scale-105 ${currentSection === 'math' ? 'bg-white text-violet-600' : 'bg-violet-500 text-white'}`}>
            ➕ Berhitung
          </button>
        </div>

        {currentSection === 'reading' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl p-4 md:p-8 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-yellow-600">Belajar Membaca Huruf</h2>
            <div className="relative">
              <button onClick={() => setReadingIndex(Math.max(0, readingIndex - 1))} disabled={readingIndex === 0} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 bg-yellow-500 text-white p-2 md:p-3 rounded-full shadow-lg disabled:opacity-50 hover:bg-yellow-600 z-10">
                <ChevronLeft size={28} />
              </button>
              <button onClick={() => setReadingIndex(Math.min(alphabetData.length - 1, readingIndex + 1))} disabled={readingIndex === alphabetData.length - 1} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 bg-yellow-500 text-white p-2 md:p-3 rounded-full shadow-lg disabled:opacity-50 hover:bg-yellow-600 z-10">
                <ChevronRight size={28} />
              </button>
              
              <div className={`${alphabetData[readingIndex].color} rounded-2xl p-6 md:p-12 text-center`}>
                <div className="mb-6">
                  <div className="text-8xl md:text-9xl font-black text-white drop-shadow-lg">{alphabetData[readingIndex].letter}</div>
                  <button onClick={() => speak(alphabetData[readingIndex].letter.toLowerCase())} className="bg-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all mt-2">
                    <Volume2 className="inline mr-2" />
                    <span className="font-bold text-base md:text-lg">Dengarkan Huruf</span>
                  </button>
                </div>
                <div className="text-7xl md:text-9xl mb-4">{alphabetData[readingIndex].image}</div>
                <div className="bg-white rounded-xl p-4 inline-block shadow-lg">
                  <div className="text-4xl md:text-5xl font-black text-gray-800 mb-2">{alphabetData[readingIndex].word}</div>
                  <button onClick={() => spellWord(alphabetData[readingIndex].word)} className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all">
                    <Volume2 className="inline mr-2" />
                    <span className="font-bold text-base md:text-lg">Eja Kata</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {currentSection === 'numbers' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl p-4 md:p-8 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-sky-600">Mengenal Angka</h2>
            <div className="relative">
                 <button onClick={() => setNumberIndex(Math.max(0, numberIndex - 1))} disabled={numberIndex === 0} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 bg-sky-500 text-white p-2 md:p-3 rounded-full shadow-lg disabled:opacity-50 hover:bg-sky-600 z-10">
                    <ChevronLeft size={28} />
                 </button>
                 <button onClick={() => setNumberIndex(Math.min(numberData.length - 1, numberIndex + 1))} disabled={numberIndex === numberData.length - 1} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 bg-sky-500 text-white p-2 md:p-3 rounded-full shadow-lg disabled:opacity-50 hover:bg-sky-600 z-10">
                    <ChevronRight size={28} />
                 </button>

                 <div className={`${numberData[numberIndex].color} rounded-2xl p-6 md:p-12 text-center`}>
                    <div className="text-8xl md:text-9xl font-black text-white mb-2 drop-shadow-lg">{numberData[numberIndex].number}</div>
                    <div className="bg-white rounded-xl p-4 inline-block shadow-lg mb-6">
                        <div className="text-4xl md:text-5xl font-black text-gray-800">{numberData[numberIndex].word}</div>
                    </div>
                    <button onClick={() => speak(numberData[numberIndex].word)} className="bg-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all mt-2">
                        <Volume2 className="inline mr-2" />
                        <span className="font-bold text-base md:text-lg">Dengarkan Angka</span>
                    </button>
                 </div>
            </div>
          </div>
        )}

        {currentSection === 'math' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl p-4 md:p-8 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-violet-600">Belajar Berhitung</h2>
            <div className="relative">
              <button onClick={() => setMathIndex(Math.max(0, mathIndex - 1))} disabled={mathIndex === 0} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 bg-violet-500 text-white p-2 md:p-3 rounded-full shadow-lg disabled:opacity-50 hover:bg-violet-600 z-10">
                <ChevronLeft size={28} />
              </button>
              <button onClick={() => setMathIndex(Math.min(mathData.length - 1, mathIndex + 1))} disabled={mathIndex === mathData.length - 1} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 bg-violet-500 text-white p-2 md:p-3 rounded-full shadow-lg disabled:opacity-50 hover:bg-violet-600 z-10">
                <ChevronRight size={28} />
              </button>
              
              <div className={`${mathData[mathIndex].color} rounded-2xl p-6 md:p-12`}>
                <div className="text-center mb-6">
                  <span className="bg-white px-4 py-2 rounded-full font-bold text-xl md:text-2xl shadow-lg">{mathData[mathIndex].type}</span>
                </div>

                <div className="flex justify-center items-center gap-2 sm:gap-4 flex-wrap">
                  <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 transform hover:scale-110 transition-all text-center"><div className="text-5xl sm:text-7xl font-black text-gray-800">{mathData[mathIndex].num1}</div></div>
                  <div className="text-4xl sm:text-6xl font-black text-white">{mathData[mathIndex].operator}</div>
                  <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 transform hover:scale-110 transition-all text-center"><div className="text-5xl sm:text-7xl font-black text-gray-800">{mathData[mathIndex].num2}</div></div>
                  <div className="text-4xl sm:text-6xl font-black text-white">=</div>
                  <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 transform hover:scale-110 transition-all text-center border-4 border-yellow-400"><div className="text-5xl sm:text-7xl font-black text-yellow-600">{mathData[mathIndex].result}</div></div>
                </div>

                <div className="text-center mt-8">
                  <button onClick={() => {
                      const fullText = `${getNumberWord(mathData[mathIndex].num1)} ${getOperatorWord(mathData[mathIndex].operator as '+' | '-' | '×' | '÷')} ${getNumberWord(mathData[mathIndex].num2)} sama dengan ${getNumberWord(mathData[mathIndex].result)}`;
                      speak(fullText);
                    }} className="bg-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                    <Volume2 className="inline mr-2" size={24} />
                    <span className="font-bold text-lg md:text-xl">Dengarkan Soal</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-12 pb-8">
          <p className="text-gray-700 text-lg font-semibold drop-shadow">
            💝 Belajar itu Menyenangkan! 💝
          </p>
        </div>
      </div>
    </div>
  );
}