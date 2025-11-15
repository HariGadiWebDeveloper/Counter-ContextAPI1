import React from "react";
import { useCounter } from "../Context/CounterContext";

const CounterButtons: React.FC = () => {
  const { onIncrement, onDecrement, onReset } = useCounter();
  return (
    <div className="flex flex-row gap-3 items-center mt-6">
      <button
        className="p-4 bg-blue-400 text-white uppercase cursor-pointer"
        onClick={onIncrement}
      >
        Increase
      </button>
      <button
        className="p-4 bg-blue-400 text-white uppercase cursor-pointer"
        onClick={onDecrement}
      >
        Decrease
      </button>
      <button
        className="p-4 bg-blue-400 text-white uppercase cursor-pointer"
        onClick={onReset}
      >
        Reset
      </button>
    </div>
  );
};

export default CounterButtons;
