function DashboardStats({ todos }) {

  const total = todos.length;

  const completed =
    todos.filter(t => t.completed).length;

  const active = total - completed;

  return (
    <div className="stats-container">

      <div className="stat-card">
        <h3>{total}</h3>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{active}</h3>
        <p>Active</p>
      </div>

      <div className="stat-card">
        <h3>{completed}</h3>
        <p>Completed</p>
      </div>

    </div>
  );
}

export default DashboardStats;