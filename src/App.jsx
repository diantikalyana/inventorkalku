// src/App.jsx
import { useState } from "react";

export default function App() {
  const [display, setDisplay] = useState("0");

  const buttons = [
    ["C", "←", "0", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-[320px] bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-blue-600 text-white text-lg font-semibold px-4 py-3">
          Kalkulator
        </div>

        <div className="bg-gray-50 h-20 flex items-end justify-end px-4 text-3xl font-light text-gray-800">
          {display}
        </div>

        <div className="grid grid-cols-4 gap-3 p-4 bg-gray-100">
          {buttons.flat().map((btn, i) => (
            <button
              key={i}
              className={`
                text-2xl font-medium rounded-xl h-14 shadow-sm transition-all
                ${btn === "C" || btn === "←"
                  ? "bg-gray-200 text-gray-800"
                  : btn === "="
                  ? "bg-cyan-300 text-white"
                  : ["÷", "×", "-", "+"].includes(btn)
                  ? "bg-orange-400 text-white"
                  : "bg-white text-gray-900"}
              `}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
