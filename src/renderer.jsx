import { createRoot } from "react-dom/client";
import { useState } from "react";
import Start from "./components/start";
import EggSelector from "./components/EggSelector";
import EggTimer from "./components/EggTimer";

const App = () => {
  const [step, setStep] = useState("start");
  const [selectedTime, setSelectedTime] = useState(null);

  if (step === "start") return <Start onStart={() => setStep("select")} />;
  if (step === "select")
    return (
      <EggSelector
        onSelect={(time) => {
          setSelectedTime(time);
          setStep("timer");
        }}
      />
    );
  if (step === "timer")
    return (
      <EggTimer
        duration={selectedTime}
        onReset={() => {
          setStep("start");
          setSelectedTime(null);
        }}
      />
    );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
