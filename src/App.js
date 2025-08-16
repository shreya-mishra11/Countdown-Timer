import "./styles.css";
import useTimer from "./hooks/useTimer";

export default function App() {
  const { timer, startHandler, resetHandler, onChangeHandler } = useTimer();
  const { hours, minutes, seconds } = timer;

  return (
    <div className="App">
      <h1>Countdown Timer</h1>

      <div className="timeLabel">
        <h3>Hours</h3>
        <h3>Minutes</h3>
        <h3>Seconds</h3>
      </div>

      <div className="timeInputs">
        <input
          type="number"
          value={hours}
          placeholder="00"
          name="hours"
          onChange={(e) => onChangeHandler("hours", e.target.value)}
        />
        <span>:</span>
        <input
          type="number"
          value={minutes}
          placeholder="00"
          className="input"
          name="minutes"
          onChange={(e) => onChangeHandler("minutes", e.target.value)}
        />
        <span>:</span>
        <input
          type="number"
          value={seconds}
          placeholder="00"
          className="input"
          name="seconds"
          onChange={(e) => onChangeHandler("seconds", e.target.value)}
        />
      </div>

      <div className="buttons">
        <button className="btn-1" onClick={startHandler}>
          Start
        </button>
        <button className="btn-2" onClick={resetHandler}>
          Reset
        </button>
      </div>
    </div>
  );
}
