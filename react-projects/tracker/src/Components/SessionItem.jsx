function SessionItem({ session }) {
  return (
    <div className="session-item">
      <p>
        {session.duration / 60} min - {session.date}
      </p>
    </div>
  );
}

export default SessionItem;