import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const fetchTasks = async () => {
    const { data } = await API.get('/tasks');
    setTasks(data);
  };

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
      return;
    }
    fetchTasks().catch(() => navigate('/login'));
  }, [navigate]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await API.post('/tasks', { title, priority, status: 'Pending' });
    setTitle('');
    fetchTasks();
  };

  const handleStatus = async (task, status) => {
    await API.put(`/tasks/${task._id}`, { status });
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const filteredTasks =
    filter === 'All' ? tasks : tasks.filter((t) => t.status === filter);

  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <div>
      <header className="navbar">
        <div className="brand">
          <div className="brand-dot">T</div>
          <span>TaskFlow</span>
        </div>
        <div className="nav-right">
          <div className="user-chip">
            <div className="avatar">{user?.name?.charAt(0) || 'U'}</div>
            <span>{user?.name}</span>
            <span className={`role-badge role-${user?.role}`}>
              {user?.role}
            </span>
          </div>
          <button className="btn btn-ghost" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Tasks</div>
            <div className="stat-value">{tasks.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">In Progress</div>
            <div className="stat-value" style={{ color: '#d97706' }}>
              {inProgressCount}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Completed</div>
            <div className="stat-value" style={{ color: '#16a34a' }}>
              {completedCount}
            </div>
          </div>
        </div>

        <div className="card">
          <form onSubmit={handleAdd} className="task-form">
            <input
              className="task-input"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
            <button type="submit" className="btn btn-primary">
              + Add Task
            </button>
          </form>
        </div>

        <div className="filter-bar">
          {['All', 'Pending', 'In Progress', 'Completed'].map((tab) => (
            <button
              key={tab}
              className={`filter-pill ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {filteredTasks.length === 0 ? (
          <div className="card empty-state">
            No tasks found in <strong>{filter}</strong>.
          </div>
        ) : (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li key={task._id} className="task-item">
                <div className="task-info">
                  <div
                    className={`task-title ${
                      task.status === 'Completed' ? 'completed' : ''
                    }`}
                  >
                    {task.title}
                  </div>
                  <div className="task-meta">
                    <span
                      className={`priority-badge priority-${task.priority.toLowerCase()}`}
                    >
                      {task.priority}
                    </span>
                  </div>
                </div>
                <div className="task-actions">
                  <select
                    value={task.status}
                    onChange={(e) => handleStatus(task, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                  {user?.role === 'admin' && (
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(task._id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}