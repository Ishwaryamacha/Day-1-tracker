function Controls({ onStart, onPause, onReset, isRunning }) {
  return (
    <div className="controls">
      {!isRunning ? (
        <button onClick={onStart}>Start</button>
      ) : (
        <button onClick={onPause}>Pause</button>
      )}
      <button onClick={onReset}>Reset</button>
    </div>
  );
}

export default Controls;