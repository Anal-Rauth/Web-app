import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import TaskFilters from '../components/TaskFilters.jsx';
import { createTask, deleteTask, fetchTasks, updateTask } from '../api/tasks.js';

const defaultTask = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  dueDate: '',
};

const DashboardPage = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [selectedTask, setSelectedTask] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTasks(filters);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = setTimeout(loadTasks, 300);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleCreateOrUpdate = async (payload) => {
    setIsSubmitting(true);
    setError('');
    try {
      if (selectedTask) {
        const updated = await updateTask(selectedTask._id, payload);
        setTasks((prev) => prev.map((task) => (task._id === updated._id ? updated : task)));
        setSelectedTask(null);
      } else {
        const created = await createTask(payload);
        setTasks((prev) => [created, ...prev]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete task "${task.title}"?`)) return;
    try {
      await deleteTask(task._id);
      setTasks((prev) => prev.filter((item) => item._id !== task._id));
    } catch (err) {
      setError(err.message);
    }
  };

  const taskFormDefaults = useMemo(() => {
    if (!selectedTask) return defaultTask;
    return {
      ...selectedTask,
      dueDate: selectedTask.dueDate ? selectedTask.dueDate.substring(0, 10) : '',
    };
  }, [selectedTask]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="text-sm text-slate-500">Welcome back</p>
        <h1 className="text-3xl font-semibold text-slate-900">{user?.name}, manage your tasks</h1>
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">
              {selectedTask ? 'Edit task' : 'Create new task'}
            </h2>
            {error && <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">{error}</p>}
            <TaskForm
              onSubmit={handleCreateOrUpdate}
              defaultValues={taskFormDefaults}
              submitLabel={selectedTask ? 'Update Task' : 'Create Task'}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="mb-4">
            <TaskFilters filters={filters} onChange={setFilters} />
          </div>
          {loading ? (
            <div className="rounded-lg bg-white p-10 text-center text-sm text-slate-500 shadow">
              Loading tasks...
            </div>
          ) : (
            <TaskList tasks={tasks} onEdit={setSelectedTask} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
