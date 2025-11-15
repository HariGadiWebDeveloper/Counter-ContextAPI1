import { createContext, useContext, useState, type ReactNode } from "react";

//step 2: Create type for the context data
//defines the types of the data what context provider provides
interface CounterContextType {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

//Step 1 : Create context for the app data
const CounterContext = createContext<CounterContextType | undefined>(undefined); //Initial value is null or undefined or any state that makes safe

//step 3 : Create context provider

export const CounterProvider = ({ children }: { children: ReactNode }) => {
  const [count, setCount] = useState<number>(0);

  const onIncrement = () => setCount((c) => c + 1);
  const onDecrement = () => setCount((c) => (c > 0 ? c - 1 : 0));
  const onReset = () => setCount(0);
  return (
    <CounterContext.Provider
      value={{ count, onIncrement, onDecrement, onReset }}
    >
      {children}
    </CounterContext.Provider>
  );
};

export const useCounter = () => {
  const context = useContext(CounterContext);
  if (!context) {
    throw new Error("useCounter must be used inside a CounterProvider");
  }
  return context;
};
