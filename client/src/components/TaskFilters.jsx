const TaskFilters = ({ filters, onChange }) => {
  return (
    <div className="grid gap-4 rounded-lg bg-white p-4 shadow-sm sm:grid-cols-3">
      <input
        type="text"
        placeholder="Search by title or description"
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        className="rounded-md border border-slate-200 px-3 py-2 focus:border-primary focus:outline-none"
      />
      <select
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
        className="rounded-md border border-slate-200 px-3 py-2 focus:border-primary focus:outline-none"
      >
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      <select
        value={filters.priority}
        onChange={(e) => onChange({ ...filters, priority: e.target.value })}
        className="rounded-md border border-slate-200 px-3 py-2 focus:border-primary focus:outline-none"
      >
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  );
};

export default TaskFilters;
