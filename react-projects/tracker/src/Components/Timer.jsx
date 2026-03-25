import { formatTime } from "../Utils/timeUtils";

function Timer({ timeLeft }) {
  return (
    <div className="timer">
      <h2>{formatTime(timeLeft)}</h2>
    </div>
  );
}

export default Timer;