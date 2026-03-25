import SessionItem from "./SessionItem";

function SessionList({ sessions }) {
  return (
    <div className="session-list">
      <h3>Session History</h3>
      {sessions.length === 0 ? (
        <p>No sessions yet</p>
      ) : (
        sessions.map((session, index) => (
          <SessionItem key={index} session={session} />
        ))
      )}
    </div>
  );
}

export default SessionList;