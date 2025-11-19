const badgeColors = {
  pending: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-emerald-100 text-emerald-700',
};

const priorityColors = {
  low: 'text-emerald-600',
  medium: 'text-amber-600',
  high: 'text-rose-600',
};

const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (!tasks.length) {
    return <p className="py-10 text-center text-sm text-slate-500">No tasks found. Create your first task above.</p>;
  }

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Title</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Priority</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Due</th>
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <tr key={task._id}>
              <td className="px-6 py-4">
                <p className="font-medium text-slate-900">{task.title}</p>
                {task.description && <p className="text-sm text-slate-500">{task.description}</p>}
              </td>
              <td className="px-6 py-4">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeColors[task.status]}`}>
                  {task.status.replace('_', ' ')}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`text-sm font-semibold ${priorityColors[task.priority]}`}>{task.priority}</span>
              </td>
              <td className="px-6 py-4 text-sm text-slate-500">
                {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2 text-sm">
                  <button onClick={() => onEdit(task)} className="text-primary hover:underline">
                    Edit
                  </button>
                  <button onClick={() => onDelete(task)} className="text-rose-600 hover:underline">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;
