import React from "react";
import { useCounter } from "../Context/CounterContext";

const CounterValue: React.FC = () => {
  const { count } = useCounter();

  return (
    <h1 className="flex flex-row items-center text-blue-900 font-bold text-lg">
      Count : <span className="text-black">{count}</span>
    </h1>
  );
};

export default CounterValue;
