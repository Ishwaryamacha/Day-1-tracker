function Stats({ sessions }) {
  const totalSessions = sessions.length;
  const totalTime = sessions.reduce(
    (sum, s) => sum + s.duration,
    0
  );

  return (
    <div className="stats">
      <h3>Stats</h3>
      <p>Total Sessions: {totalSessions}</p>
      <p>Total Focus Time: {totalTime / 60} mins</p>
    </div>
  );
}

export default Stats;