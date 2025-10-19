export default function Button({ label, onClick }) {
  let colorClass =
    label === "C"
      ? "bg-gray-200 text-black"
      : label === "←"
      ? "bg-gray-200 text-black"
      : label === "="
      ? "bg-cyan-200"
      : ["+", "-", "×", "÷"].includes(label)
      ? "bg-orange-400 text-white"
      : "bg-white text-black";

  return (
    <button
      onClick={onClick}
      className={`${colorClass} py-3 rounded-lg text-lg font-semibold shadow-sm active:scale-95 transition-transform`}
    >
      {label}
    </button>
  );
}
