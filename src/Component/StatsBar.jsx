function StatsBar({ students }) {
  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avgScore =
    students.length === 0
      ? 0
      : Math.round(students.reduce((sum, s) => sum + s.score, 0) / students.length);

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span className="stat-label">TOTAL</span>
        <span className="stat-value">{total}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">PASSED</span>
        <span className="stat-value">{passed}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">FAILED</span>
        <span className="stat-value">{total - passed}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">AVG SCORE</span>
        <span className="stat-value">{avgScore}</span>
      </div>
    </div>
  );
}

export default StatsBar;