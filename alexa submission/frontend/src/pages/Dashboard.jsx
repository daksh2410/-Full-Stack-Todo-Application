import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { todoAPI } from '../api/api';

const Dashboard = () => {
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
  });

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodos();
  }, []);

  useEffect(() => {
    filterTodos();
  }, [todos, filter]);

  const fetchTodos = async () => {
    try {
      const data = await todoAPI.getTodos();
      setTodos(data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTodos = () => {
    let filtered = [...todos];
    
    if (filter === 'active') {
      filtered = filtered.filter(todo => !todo.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    } else if (filter === 'high') {
      filtered = filtered.filter(todo => todo.priority === 'high' && !todo.completed);
    }
    
    setFilteredTodos(filtered);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) return;

    try {
      const newTodo = await todoAPI.createTodo(formData);
      setTodos([newTodo, ...todos]);
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
      });
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      const updatedTodo = await todoAPI.toggleTodo(id);
      setTodos(todos.map(todo => 
        todo._id === id ? updatedTodo : todo
      ));
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const handleDeleteTodo = async (id) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) return;

    try {
      await todoAPI.deleteTodo(id);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  return (
    <div className="dashboard">
      <div className="navbar">
        <div className="navbar-brand">📝 Todo App</div>
        <div className="navbar-user">
          <div className="user-info">
            <div className="user-avatar">{getInitials(user?.name || 'U')}</div>
            <span>{user?.name}</span>
          </div>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="container">
        <div className="todo-header">
          <h2>My Tasks</h2>
          
          <form onSubmit={handleAddTodo} className="add-todo-form">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              required
            />
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description (optional)"
            />
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />
            <button type="submit" className="btn-add">
              + Add Task
            </button>
          </form>

          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({stats.total})
            </button>
            <button
              className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active ({stats.active})
            </button>
            <button
              className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({stats.completed})
            </button>
            <button
              className={`filter-tab ${filter === 'high' ? 'active' : ''}`}
              onClick={() => setFilter('high')}
            >
              High Priority
            </button>
          </div>
        </div>

        {loading ? (
          <div className="empty-state">
            <h3>Loading...</h3>
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks found</h3>
            <p>Add a new task to get started!</p>
          </div>
        ) : (
          <div className="todos-list">
            {filteredTodos.map((todo) => (
              <div key={todo._id} className="todo-item">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo._id)}
                />
                <div className="todo-content">
                  <div className={`todo-title ${todo.completed ? 'completed' : ''}`}>
                    {todo.title}
                  </div>
                  {todo.description && (
                    <div className="todo-description">{todo.description}</div>
                  )}
                  <div className="todo-meta">
                    <span className={`priority-badge priority-${todo.priority}`}>
                      {todo.priority}
                    </span>
                    {todo.dueDate && (
                      <span className="due-date">
                        📅 {formatDate(todo.dueDate)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="todo-actions">
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => handleDeleteTodo(todo._id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
