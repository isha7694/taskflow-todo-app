export default function StatsBar({ stats }) {
  const getCount = (statusVal) => {
    const found = stats.find((s) => s._id === statusVal);
    return found ? found.count : 0;
  };

  const total = stats.reduce((sum, s) => sum + s.count, 0);

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-num">{total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-item pending">
        <span className="stat-num">{getCount("pending")}</span>
        <span className="stat-label">Pending</span>
      </div>
      <div className="stat-item in-progress">
        <span className="stat-num">{getCount("in-progress")}</span>
        <span className="stat-label">In Progress</span>
      </div>
      <div className="stat-item completed">
        <span className="stat-num">{getCount("completed")}</span>
        <span className="stat-label">Completed</span>
      </div>
    </div>
  );
}
