import { useState } from "react";
import Display from "./Display";
import Button from "./Button";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") return setInput("");
    if (value === "←") return setInput(input.slice(0, -1));
    if (value === "=") {
      try {
        // eslint-disable-next-line no-eval
        setInput(String(eval(input.replace("×", "*").replace("÷", "/"))));
      } catch {
        setInput("Error");
      }
      return;
    }
    setInput(input + value);
  };

  const buttons = [
    "C", "←", "0", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ];

  return (
    <div className="bg-gray-300 p-6 rounded-[2rem] shadow-2xl flex flex-col items-center">
      <div className="bg-blue-700 w-[320px] rounded-t-[1rem] py-3 px-4 text-white font-semibold text-lg">
        Kalkulator
      </div>

      <div className="bg-white w-[320px] h-[100px] flex items-end justify-end p-4 text-3xl font-mono border-y border-gray-200">
        {input || "0"}
      </div>

      <div className="bg-white w-[320px] grid grid-cols-4 gap-3 p-4 rounded-b-[1rem]">
        {buttons.map((btn, i) => (
          <Button key={i} label={btn} onClick={() => handleClick(btn)} />
        ))}
      </div>
    </div>
  );
}
