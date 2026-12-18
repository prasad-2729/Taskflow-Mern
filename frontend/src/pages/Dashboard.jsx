import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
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

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>TaskFlow Dashboard</h2>
        <div>
          <span style={{ marginRight: 12 }}>
            {user?.name} ({user?.role})
          </span>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, margin: '20px 0' }}>
        <input
          style={{ flex: 1 }}
          placeholder="New task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task._id}
            style={{
              border: '1px solid #ddd',
              padding: 12,
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <strong>{task.title}</strong> — <small>{task.priority}</small>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <select value={task.status} onChange={(e) => handleStatus(task, e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              {user?.role === 'admin' && (
                <button onClick={() => handleDelete(task._id)}>Delete</button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}