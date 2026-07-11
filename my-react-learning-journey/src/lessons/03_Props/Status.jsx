function Status({ isOnline }) {
  return (
    <h2>
      {isOnline ? "🟢 Online" : "🔴 Offline"}
    </h2>
  );
}

export default Status;