import "./App.css";
import CounterButtons from "./Components/CounterButtons";
import CounterValue from "./Components/CounterValue";

function App() {
  return (
    <div className="flex flex-col items-center justify-center h-vh">
      <CounterValue />
      <CounterButtons />
    </div>
  );
}

export default App;
